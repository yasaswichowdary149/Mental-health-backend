import Session from '../models/Session.js';
import User from '../models/User.js';

// Get all sessions for current user
export const getSessions = async (req, res) => {
  try {
    let query;
    if (req.user.role === 'admin') {
      query = Session.find();
    } else {
      query = Session.find({ student: req.user.id });
    }

    const sessions = await query
      .populate('student', 'name email')
      .populate('therapist', 'name email')
      .sort({ sessionDate: -1 });

    res.status(200).json({
      success: true,
      count: sessions.length,
      data: sessions,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single session
export const getSession = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id)
      .populate('student', 'name email')
      .populate('therapist', 'name email');

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    res.status(200).json({
      success: true,
      data: session,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Book therapy session
export const bookSession = async (req, res) => {
  try {
    const { title, description, sessionDate, mood, sessionType, doctorId } = req.body;

    if (!title || !sessionDate) {
      return res.status(400).json({ message: 'Please provide title and session date' });
    }

    const session = await Session.create({
      student: req.user.id,
      therapist: doctorId || null,
      title,
      description,
      mood,
      sessionType,
      sessionDate,
      status: 'pending',
    });

    await session.populate('student', 'name email');
    if (doctorId) {
      await session.populate('therapist', 'name email');
    }

    res.status(201).json({
      success: true,
      data: session,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Approve session (Admin only)
export const approveSession = async (req, res) => {
  try {
    const { therapistId } = req.body;

    let session = await Session.findById(req.params.id);

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    session.therapist = therapistId;
    session.status = 'approved';
    await session.save();

    await session.populate('student', 'name email');
    await session.populate('therapist', 'name email');

    res.status(200).json({
      success: true,
      data: session,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Complete session and add feedback
export const completeSession = async (req, res) => {
  try {
    const { feedbackRating, feedbackComments, notes } = req.body;

    let session = await Session.findById(req.params.id);

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    session.status = 'completed';
    session.feedbackRating = feedbackRating;
    session.feedbackComments = feedbackComments;
    session.notes = notes;
    await session.save();

    res.status(200).json({
      success: true,
      data: session,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel session
export const cancelSession = async (req, res) => {
  try {
    let session = await Session.findById(req.params.id);

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    session.status = 'cancelled';
    await session.save();

    res.status(200).json({
      success: true,
      data: session,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
