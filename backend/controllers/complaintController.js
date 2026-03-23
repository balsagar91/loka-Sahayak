const Complaint = require("../models/Complaint");

// Create
exports.createComplaint = async (req, res) => {
  try {
    const data = await Complaint.create({
      ...req.body,
      createdBy: req.user.id
    });
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Get all
exports.getAllComplaints = async (req, res) => {
  const data = await Complaint.find();
  res.json(data);
};

// My complaints
exports.getMyComplaints = async (req, res) => {
  const data = await Complaint.find({ createdBy: req.user.id });
  res.json(data);
};

// Update
exports.updateStatus = async (req, res) => {
  const data = await Complaint.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(data);
};