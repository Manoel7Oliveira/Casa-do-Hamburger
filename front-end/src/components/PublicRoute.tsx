import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router";

const PublicRoute = ({ children }: { children: ReactNode }) => {
  const [ischecking, setIsChecking] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const cookie = document.cookie;

    if (cookie) {
      const cookies = cookie.split("; ");
      const userCookie = cookies.find((c) => c.startsWith("user="));

      if (userCookie) {
        navigate("/", { replace: true });
        return;
      }
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Correção temporária
    setIsChecking(false);
  }, [navigate]);

  if (ischecking) {
    return <p>Carregando</p>;
  }

  return <div>{children}</div>;
};

export default PublicRoute;
