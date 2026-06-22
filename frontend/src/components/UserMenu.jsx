import { useRouter } from "next/router";
import { FaUserCircle } from "react-icons/fa";

export default function UserMenu() {

  const router = useRouter();

  const logout = () => {

    localStorage.removeItem("token");

    router.replace("/login");

  };

  return (

    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px"
      }}
    >

      <FaUserCircle size={26} />

      <button
        onClick={logout}
        style={{
          padding: "8px 14px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>

    </div>

  );

}