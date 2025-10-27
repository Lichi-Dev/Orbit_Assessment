const Scholarship = require("../models/Scholarship");

exports.searchScholarships = async (req, res) => {
  try {
    const { q, page = 1, limit = 6 } = req.query;

    let matchCriteria = {};

    if (q && q.trim() !== "") {
      const searchRegex = new RegExp(q, "i");
      matchCriteria = {
        $or: [
          { title: { $regex: searchRegex } },
          { organization: { $regex: searchRegex } },
          { description: { $regex: searchRegex } },
        ],
      };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [scholarships, total] = await Promise.all([
      Scholarship.find(matchCriteria).limit(parseInt(limit)).skip(skip),
      Scholarship.countDocuments(matchCriteria),
    ]);

    res.status(200).json({
      success: true,
      count: total,
      currentPage: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
      hasMore: skip + parseInt(limit) < total,
      data: scholarships,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Server Error",
    });
  }
};
