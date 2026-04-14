import React from "react";
import { render, screen } from "@testing-library/react";

import PromoSectionEditDialogComponent from "../PromoSectionEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders promoSection edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <PromoSectionEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("promoSection-edit-dialog-component")).toBeInTheDocument();
});
