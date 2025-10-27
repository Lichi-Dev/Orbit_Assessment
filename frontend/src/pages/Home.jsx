import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { searchScholarships } from "../utils/api";
import ScholarshipCard from "../components/ScholarshipCard";
import ScholarshipFilters from "../components/ScholarshipFilters";
import useDebounce from "../hooks/useDebounce";
import LoadingSpinner from "../components/LoadingSpinner";

const Home = () => {
  const [scholarships, setScholarships] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    gpa: "",
    location: "",
    basis: "",
    category: "",
  });

  const debouncedFilters = useDebounce(filters, 500);
  const debouncedSearch = useDebounce(searchQuery, 500);

  useEffect(() => {
    const fetchScholarships = async () => {
      setLoading(true);
      setError(null);
      setCurrentPage(1);

      try {
        let data;
        const hasFilters = Object.values(debouncedFilters).some(
          (v) => v !== "" && v !== undefined
        );

        const searchQuery = debouncedSearch || "";

        if (hasFilters && searchQuery) {
          const searchResults = await searchScholarships(searchQuery, 1, 100);
          data = applyFiltersToResults(searchResults, debouncedFilters);
        } else if (hasFilters && !searchQuery) {
          const searchResults = await searchScholarships("", 1, 100);
          data = applyFiltersToResults(searchResults, debouncedFilters);
        } else {
          data = await searchScholarships(searchQuery, 1, 6);
        }

        setScholarships(data.data || data);
        setTotalCount(data.count || data.data?.length || 0);
        setHasMore(data.hasMore || false);
        setCurrentPage(data.currentPage || 1);
      } catch (err) {
        setError(err.message || "Failed to load scholarships");
      } finally {
        setLoading(false);
      }
    };

    fetchScholarships();
  }, [debouncedFilters, debouncedSearch]);

  const applyFiltersToResults = (searchResults, filters) => {
    let results = [...searchResults.data];
    const totalResults = results.length;

    if (filters.gpa) {
      results = results.filter(
        (scholarship) =>
          !scholarship.gpa_requirement ||
          scholarship.gpa_requirement <= filters.gpa
      );
    }

    if (filters.location) {
      results = results.filter(
        (scholarship) =>
          scholarship.location &&
          scholarship.location
            .toLowerCase()
            .includes(filters.location.toLowerCase())
      );
    }

    if (filters.basis) {
      results = results.filter(
        (scholarship) => scholarship.basis === filters.basis
      );
    }

    if (filters.category) {
      results = results.filter(
        (scholarship) => scholarship.category === filters.category
      );
    }

    const page = 1;
    const limit = 6;
    const paginatedResults = results.slice((page - 1) * limit, page * limit);
    const hasMore = paginatedResults.length === limit && results.length > limit;

    return {
      success: true,
      count: results.length,
      currentPage: 1,
      totalPages: Math.ceil(results.length / limit),
      hasMore,
      data: paginatedResults,
    };
  };

  const loadMore = async () => {
    const nextPage = currentPage + 1;
    setLoadingMore(true);

    try {
      const hasFilters = Object.values(debouncedFilters).some(
        (v) => v !== "" && v !== undefined
      );

      const searchQuery = debouncedSearch || "";

      if (hasFilters && searchQuery) {
        const searchResults = await searchScholarships(debouncedSearch, 1, 100);
        const filteredResults = applyFiltersToFullSearch(
          searchResults,
          debouncedFilters
        );

        const limit = 6;
        const startIndex = nextPage * limit - limit;
        const endIndex = nextPage * limit;
        const nextBatch = filteredResults.slice(startIndex, endIndex);

        setScholarships([...scholarships, ...nextBatch]);
        setHasMore(endIndex < filteredResults.length);
        setCurrentPage(nextPage);
      } else if (hasFilters && !searchQuery) {
        const searchResults = await searchScholarships("", 1, 100);
        const filteredResults = applyFiltersToFullSearch(
          searchResults,
          debouncedFilters
        );

        const limit = 6;
        const startIndex = nextPage * limit - limit;
        const endIndex = nextPage * limit;
        const nextBatch = filteredResults.slice(startIndex, endIndex);

        setScholarships([...scholarships, ...nextBatch]);
        setHasMore(endIndex < filteredResults.length);
        setCurrentPage(nextPage);
      } else {
        const data = await searchScholarships(searchQuery, nextPage, 6);
        setScholarships([...scholarships, ...(data.data || data)]);
        setHasMore(data.hasMore || false);
        setCurrentPage(nextPage);
      }
    } catch (err) {
      console.error("Failed to load more scholarships:", err);
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 200
      ) {
        if (!loading && !loadingMore && hasMore && scholarships.length > 0) {
          loadMore();
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, loadingMore, hasMore, scholarships.length]);

  const applyFiltersToFullSearch = (searchResults, filters) => {
    let results = [...searchResults.data];

    if (filters.gpa) {
      results = results.filter(
        (scholarship) =>
          !scholarship.gpa_requirement ||
          scholarship.gpa_requirement <= filters.gpa
      );
    }

    if (filters.location) {
      results = results.filter(
        (scholarship) =>
          scholarship.location &&
          scholarship.location
            .toLowerCase()
            .includes(filters.location.toLowerCase())
      );
    }

    if (filters.basis) {
      results = results.filter(
        (scholarship) => scholarship.basis === filters.basis
      );
    }

    if (filters.category) {
      results = results.filter(
        (scholarship) => scholarship.category === filters.category
      );
    }

    return results;
  };

  const { loading: authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size={150} message="Loading your dashboard..." />
      </div>
    );
  }

  return (
    <div>
      <header className="bg-white shadow-sm mb-4 sm:mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-600">
              Scholarship Matcher
            </h1>
            <div className="flex items-center gap-2 sm:gap-4">
              {isAuthenticated ? (
                <>
                  <span className="text-sm sm:text-base text-gray-700 hidden sm:inline">
                    Welcome, {user?.name}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-700 sm:hidden">
                    {user?.name?.split(" ")[0]}
                  </span>
                  <button
                    onClick={logout}
                    className="text-xs sm:text-sm text-gray-600 hover:text-gray-900 px-2 sm:px-3"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => navigate("/login")}
                    className="text-xs sm:text-sm text-gray-600 hover:text-gray-900 px-2 sm:px-3"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => navigate("/register")}
                    className="bg-blue-600 text-white text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-md hover:bg-blue-700"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-3">
            Find Your Perfect Scholarship
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600">
            Discover opportunities that match your profile
          </p>
        </div>

        <div className="mb-4 sm:mb-6">
          <input
            type="text"
            placeholder="Search scholarships..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="mt-2 text-sm text-blue-600 hover:text-blue-800"
            >
              Clear search
            </button>
          )}
        </div>

        <ScholarshipFilters filters={filters} onChange={setFilters} />

        {loading ? (
          <div className="text-center py-12">
            <LoadingSpinner size={120} message="Loading scholarships..." />
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <div className="text-red-600 text-xl mb-2">⚠️</div>
            <p className="text-red-600 text-lg">{error}</p>
          </div>
        ) : scholarships.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No scholarships found matching your criteria.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <p className="text-gray-600">
                Showing {scholarships.length} of {totalCount} scholarship
                {totalCount !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {scholarships.map((scholarship) => (
                <ScholarshipCard
                  key={scholarship._id}
                  scholarship={scholarship}
                />
              ))}
            </div>
          </>
        )}

        {loadingMore && (
          <div className="text-center mt-8">
            <LoadingSpinner size={60} message="Loading more..." />
          </div>
        )}

        {!loading &&
          !loadingMore &&
          !error &&
          hasMore &&
          scholarships.length > 0 && (
            <div className="text-center mt-8">
              <button
                onClick={loadMore}
                className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                Load More
              </button>
            </div>
          )}

        {!loading &&
          !loadingMore &&
          !error &&
          !hasMore &&
          scholarships.length > 0 && (
            <div className="text-center mt-8 py-4">
              <p className="text-gray-500 text-sm">
                You've reached the end of the results
              </p>
            </div>
          )}
      </div>
    </div>
  );
};

export default Home;
