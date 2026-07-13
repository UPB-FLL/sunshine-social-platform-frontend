import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";

function loadPlatformWithApiUrl(apiUrl) {
  jest.resetModules();

  if (apiUrl) {
    process.env.REACT_APP_POSTS_API_URL = apiUrl;
  } else {
    delete process.env.REACT_APP_POSTS_API_URL;
  }

  return require("./Platform").default;
}

afterEach(() => {
  delete process.env.REACT_APP_POSTS_API_URL;
  delete window.grecaptcha;
  jest.restoreAllMocks();
});

test("shows a configuration message when the posts API URL is missing", () => {
  const Platform = loadPlatformWithApiUrl("");

  render(<Platform />);

  expect(
    screen.getByText(/posts backend is not configured/i)
  ).toBeInTheDocument();
});

test("shows a captcha setup error instead of crashing when captcha is unavailable", () => {
  const Platform = loadPlatformWithApiUrl("https://api.example.test");
  jest.spyOn(global, "fetch").mockResolvedValue({
    json: () => Promise.resolve([]),
  });

  render(<Platform />);
  fireEvent.click(screen.getByRole("button", { name: /add a post/i }));

  expect(screen.getByText(/captcha is not ready/i)).toBeInTheDocument();
});
