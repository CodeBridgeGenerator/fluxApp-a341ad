import React from "react";
import { render, screen } from "@testing-library/react";

import StorefrontPage from "../StorefrontPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders storefront page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <StorefrontPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("storefront-datatable")).toBeInTheDocument();
    expect(screen.getByRole("storefront-add-button")).toBeInTheDocument();
});
