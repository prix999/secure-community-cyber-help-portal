
import { useEffect, useState } from "react";
import { checkBackend, checkDatabase } from "../api";

export default function ConnectionStatus() {
  const [backend, setBackend] = useState("Checking...");
  const [database, setDatabase] = useState("Checking...");

  useEffect(() => {
    checkBackend()
      .then(() => setBackend("Connected"))
      .catch(() => setBackend("Disconnected"));

    checkDatabase()
      .then(() => setDatabase("Connected"))
      .catch(() => setDatabase("Disconnected"));
  }, []);

  return (
    <div>
      <p>Backend: {backend}</p>
      <p>Database: {database}</p>
    </div>
  );
}
