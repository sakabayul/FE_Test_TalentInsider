import { create } from "zustand";

const getInitialUser = () => {
  try {
    const user =
      localStorage.getItem("user");

    if (
      !user ||
      user === "undefined"
    ) {
      return null;
    }

    return JSON.parse(user);
  } catch (error) {
    console.error(
      "Invalid user in localStorage:",
      error
    );

    return null;
  }
};

export const useAuthStore = create(
  (set) => ({
    user: getInitialUser(),

    token: localStorage.getItem("token"),

    setAuth: ({ user, token }) => {
      localStorage.setItem(
        "token",
        token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      set({
        user,
        token,
      });
    },

    logout: () => {
      localStorage.removeItem(
        "token"
      );

      localStorage.removeItem(
        "user"
      );

      set({
        user: null,
        token: null,
      });
    },
  })
);