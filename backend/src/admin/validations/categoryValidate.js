const catValidate = (data) => {
  const errors = {};
  if (!data.name) {
    errors.name = "nhap name";
  }
  if (!data.description) {
    errors.description = "nhap description";
  }
  return errors;
};

module.exports = catValidate;
