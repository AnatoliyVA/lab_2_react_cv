import { useEffect, useState } from "react";

function Footer() {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    const systemInfo = {
      userAgent: navigator.userAgent,
      platform: navigator.platform
    };

    // зберігаємо
    localStorage.setItem("systemInfo", JSON.stringify(systemInfo));

    // отримуємо
    const data = JSON.parse(localStorage.getItem("systemInfo"));
    setInfo(data);
  }, []);

  return (
    <footer>
      {info && (
        <div>
          <p>Browser: {info.userAgent}</p>
          <p>Platform: {info.platform}</p>
        </div>
      )}
    </footer>
  );
}

export default Footer;