import React from "react";
import { render, screen } from "@testing-library/react";

import StorefrontCreateDialogComponent from "../StorefrontCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders storefront create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <StorefrontCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("storefront-create-dialog-component")).toBeInTheDocument();
});
