import React from "react";
import { render } from "@testing-library/react";
import App from "./App";
import { enableChineseInterface } from "./i18n/zh-CN";

jest.mock("react-ga", () => ({
  initialize: jest.fn(),
  pageview: jest.fn(),
  event: jest.fn(),
}));

test("renders the Chinese game login", () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true });
  const container = document.createElement("div");
  container.id = "root";
  document.body.appendChild(container);
  const view = render(<App />, { container });
  enableChineseInterface();
  expect(view.getByRole("heading", { name: "加入游戏" })).toBeInTheDocument();
  expect(view.getByRole("heading", { name: "创建房间" })).toBeInTheDocument();
  view.unmount();
  container.remove();
});
