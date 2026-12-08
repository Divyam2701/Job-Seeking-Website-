const DEFAULT_COOKIE_DAYS = 90;

export const cookieOptions = () => {
  const days = Number(process.env.COOKIE_EXPIRE) || DEFAULT_COOKIE_DAYS;
  return {
    expires: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
    // frontend needs to read the token to attach it as a header for the
    // cross-origin calls, so this can't be httpOnly anymore
    httpOnly: false,
    sameSite: "none",
    secure: false,
    path: "/",
  };
};

export const sendToken = (user, statusCode, res, message) => {
  const token = user.getJWTToken();

  res.status(statusCode).cookie("token", token, cookieOptions()).json({
    success: true,
    user,
    message,
    token,
  });
};
