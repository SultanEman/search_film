import { useEffect } from "react";

export function useLocalStorage(watched) {
  useEffect(
    function () {
      localStorage.setItem("watched", JSON.stringify(watched));
    },
    [watched],
  );
}
