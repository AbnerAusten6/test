import ReactDOM from "react-dom/client";

import Loading from "./loading";

const showLoading = () => {
  const loading = document.getElementById("loading") as HTMLDivElement;
  ReactDOM.createRoot(loading).render(<Loading />);
};

export default showLoading;
