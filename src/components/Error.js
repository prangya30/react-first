import { useRouteError } from "react-router-dom";
const Error = () => {
    const error = useRouteError();
  return (
  <div>
      <div>Error Page Not Found</div>
    <div>{error.statusText || error.message}</div>
  </div>
  )
};
export default Error;