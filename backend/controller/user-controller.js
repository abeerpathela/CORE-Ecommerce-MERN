import User from '../model/userSchema.js';
import { asyncHandler } from '../middleware/error.js';
import { createToken, hashPassword, verifyPassword } from '../utils/auth.js';

const publicUser = (user) => ({
  id: user._id || user.id,
  firstname: user.firstname,
  lastname: user.lastname,
  username: user.username,
  email: user.email,
});

export const signup = asyncHandler(async (request, response) => {
  if (!request.app.locals.database?.connected) {
    return response.status(201).json({
      token: createToken({ sub: `demo-${Date.now()}`, role: 'customer' }),
      user: publicUser({ id: `demo-${Date.now()}`, ...request.body }),
      demo: true,
    });
  }

  const { firstname, lastname, username, email, password } = request.body;
  const existing = await User.findOne({ $or: [{ username }, { email }] }).lean();
  if (existing) {
    const error = new Error('An account already exists with that email or username');
    error.status = 409;
    throw error;
  }

  const user = await User.create({
    firstname, lastname, username, email,
    passwordHash: await hashPassword(password),
  });
  response.status(201).json({
    token: createToken({ sub: user._id.toString(), role: user.role }),
    user: publicUser(user),
  });
});

export const login = asyncHandler(async (request, response) => {
  if (!request.app.locals.database?.connected) {
    return response.json({
      token: createToken({ sub: 'demo-user', role: 'customer' }),
      user: { id: 'demo-user', firstname: 'Explorer', username: request.body.username },
      demo: true,
    });
  }

  const identity = request.body.username.toLowerCase();
  const user = await User.findOne({ $or: [{ username: identity }, { email: identity }] })
    .select('+passwordHash');
  if (!user || !(await verifyPassword(request.body.password, user.passwordHash))) {
    const error = new Error('Invalid username or password');
    error.status = 401;
    throw error;
  }
  user.lastLoginAt = new Date();
  await user.save();
  response.json({
    token: createToken({ sub: user._id.toString(), role: user.role }),
    user: publicUser(user),
  });
});

export const userSignUp = signup;
export const userLogIn = login;
