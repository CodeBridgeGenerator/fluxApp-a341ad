import React from "react";
import { render, screen } from "@testing-library/react";

import PromoSectionPage from "../PromoSectionPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders promoSection page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <PromoSectionPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("promoSection-datatable")).toBeInTheDocument();
    expect(screen.getByRole("promoSection-add-button")).toBeInTheDocument();
});
