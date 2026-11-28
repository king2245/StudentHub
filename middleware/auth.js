
exports.attachUser = (req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  next();
};

exports.requireAuth = (req, res, next) => {
  if (!req.session.user) {
    req.session.notice = "Please log in to continue.";
    return res.redirect("/login");
  }

  next();
};

exports.requireAdmin = (req, res, next) => {
  if (!req.session.user) {
    req.session.notice = "Please log in to continue.";
    return res.redirect("/login");
  }

  if (req.session.user.role !== "admin") {
    req.session.notice = "Administrator access is required.";
    return res.redirect("/");
  }

  next();
};
