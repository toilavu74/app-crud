const Errors = (props) => {
  const err = props.errors;
  const renderError = () => {
    if (Object.keys(err).length > 0) {
      return Object.keys(err).map((key, index) => {
        return <li key={index}>{err[key]}</li>;
      });
    }
  };
  return (
    <>
      <ul className="err">{renderError()}</ul>
    </>
  );
};
export default Errors;
