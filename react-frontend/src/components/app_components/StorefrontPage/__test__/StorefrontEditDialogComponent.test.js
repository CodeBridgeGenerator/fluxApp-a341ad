import React from "react";
import { render, screen } from "@testing-library/react";

import StorefrontEditDialogComponent from "../StorefrontEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders storefront edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <StorefrontEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("storefront-edit-dialog-component")).toBeInTheDocument();
});
