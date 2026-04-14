import React from "react";
import ProjectLayout from "../../Layouts/ProjectLayout";
import { connect } from "react-redux";
import StorefrontPage from "./StorefrontPage";

const StorefrontProjectLayoutPage = (props) => {
  return (
    <ProjectLayout>
      <StorefrontPage />
    </ProjectLayout>
  );
};

const mapState = (state) => {
  const { user, isLoggedIn } = state.auth;
  return { user, isLoggedIn };
};

const mapDispatch = (dispatch) => ({
  alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(StorefrontProjectLayoutPage);