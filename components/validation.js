const validateProfile = (name, email) => {
  if (!name || name.trim().length < 2) {
    return { field: "name", error: "NAME_ERROR" };
  }

  const emailRegex = /\S+@\S+\.\S+/;
  if (!emailRegex.test(email)) {
    return { field: "email", error: "EMAIL_ERROR" };
  }

  return null;
};

module.exports = { validateProfile };