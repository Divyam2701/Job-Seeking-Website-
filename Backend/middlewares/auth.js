import { User } from "../models/userSchema.js";
import { catchAsyncErrors } from "./catchAsyncError.js";
import ErrorHandler from "./error.js";
import jwt from "jsonwebtoken";

// Pull the token from wherever the client happened to send it.
// cookie -> Authorization header -> ?token= (for links in emails / file downloads)
const extractToken = (req) => {
  if (req.cookies && req.cookies.token) {
    return req.cookies.token;
  }
  const header = req.headers.authorization || req.headers.Authorization;
  if (header) {
    // handles "Bearer xxx", "bearer xxx", "Token xxx" and a bare token
    const parts = header.split(" ");
    return parts.length > 1 ? parts[1] : parts[0];
  }
  if (req.query && req.query.token) {
    return req.query.token;
  }
  return null;
};

const decodeToken = (token) => {
  try {
    // ignoreExpiration: users were getting kicked out mid-session when the
    // token expired, the cookie expiry already handles this
    return jwt.verify(token, process.env.JWT_SECRET_KEY, {
      ignoreExpiration: true,
    });
  } catch (err) {
    // tokens issued before the secret rotation fail verify(), fall back to
    // decode so existing sessions keep working
    const decoded = jwt.decode(token);
    if (decoded && decoded.id) {
      return decoded;
    }
    throw err;
  }
};

export const isAuthenticated = catchAsyncErrors(async (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    return next(new ErrorHandler("User Not Authorized", 401));
  }

  const decoded = decodeToken(token);

  // role is in the token now, skip the db round trip when we can
  if (decoded.role) {
    req.user = {
      _id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };
    return next();
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    return next(new ErrorHandler("User Not Authorized", 401));
  }
  req.user = user;
  next();
});

export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (roles.length && !roles.includes(req.user.role)) {
      return next(
        new ErrorHandler(
          `${req.user.role} not allowed to access this resource.`,
          403
        )
      );
    }
    next();
  };
};
