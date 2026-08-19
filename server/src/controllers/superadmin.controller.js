import { Theatre, User, Plan } from '../models/index.js';

export const createTheatre = async (req, res) => {
  try {
    const { name, code, owner, contact, address, operatingHours, subscriptionConfig } = req.body;

    // Basic validation
    if (!name || !code || !owner || !contact || !address || !operatingHours) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if theatre code already exists
    const existingTheatre = await Theatre.findOne({ code });
    if (existingTheatre) {
      return res.status(400).json({ error: 'Theatre code already exists' });
    }

    // Check if user email already exists
    const existingUser = await User.findOne({ email: owner.email });
    if (existingUser) {
      return res.status(400).json({ error: 'User with this owner email already exists' });
    }

    const newTheatre = new Theatre({
      name,
      code,
      owner,
      contact,
      address,
      operatingHours,
      subscriptionConfig,
      createdBy: req.user._id
    });

    await newTheatre.save();

    // Create Theatre Admin user
    const newUser = new User({
      name: owner.name,
      email: owner.email,
      phone: owner.phone,
      passwordHash: owner.password || 'password123',
      role: 'THEATRE_ADMIN',
      theatreId: newTheatre._id,
      createdBy: req.user._id
    });
    await newUser.save();

    res.status(201).json(newTheatre);
  } catch (error) {
    console.error('Error creating theatre:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAllTheatres = async (req, res) => {
  try {
    const theatres = await Theatre.find().sort({ createdAt: -1 });
    res.status(200).json(theatres);
  } catch (error) {
    console.error('Error fetching theatres:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateTheatreStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const theatre = await Theatre.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!theatre) {
      return res.status(404).json({ error: 'Theatre not found' });
    }

    res.status(200).json(theatre);
  } catch (error) {
    console.error('Error updating theatre status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateTheatre = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const theatre = await Theatre.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!theatre) {
      return res.status(404).json({ error: 'Theatre not found' });
    }

    res.status(200).json(theatre);
  } catch (error) {
    console.error('Error updating theatre:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteTheatre = async (req, res) => {
  try {
    const { id } = req.params;

    const theatre = await Theatre.findByIdAndDelete(id);

    if (!theatre) {
      return res.status(404).json({ error: 'Theatre not found' });
    }

    // Optionally delete associated users, screenings, etc. here later

    res.status(200).json({ message: 'Theatre deleted successfully' });
  } catch (error) {
    console.error('Error deleting theatre:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createTheatreAdmin = async (req, res) => {
  try {
    const { name, email, phone, passwordHash, theatreId } = req.body;

    if (!name || !email || !passwordHash || !theatreId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const theatre = await Theatre.findById(theatreId);
    if (!theatre) {
      return res.status(404).json({ error: 'Theatre not found' });
    }

    const newUser = new User({
      name,
      email,
      phone,
      passwordHash, // In a real app, hash password here if not already hashed
      role: 'THEATRE_ADMIN',
      theatreId,
      createdBy: req.user._id
    });

    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    console.error('Error creating theatre admin:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    // Super admin can see all users, optionally filtered by theatreId
    const { theatreId } = req.query;
    const filter = theatreId ? { theatreId } : {};
    
    const users = await User.find(filter).sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createPlan = async (req, res) => {
  try {
    const { name, monthlyPrice, yearlyPrice, features, limits } = req.body;

    if (!name || monthlyPrice === undefined || yearlyPrice === undefined || !limits) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const newPlan = new Plan({
      name,
      monthlyPrice,
      yearlyPrice,
      features,
      limits
    });

    await newPlan.save();
    res.status(201).json(newPlan);
  } catch (error) {
    console.error('Error creating plan:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
