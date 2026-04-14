/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Checkbox } from 'primereact/checkbox';


const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
        if (Object.hasOwnProperty.call(errorObj.errors, key)) {
            const element = errorObj.errors[key];
            if (element?.message) {
                errMsg.push(element.message);
            }
        }
    }
    return errMsg.length ? errMsg : errorObj.message ? errorObj.message : null;
};

const PromoSectionEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

    

    const onSave = async () => {
        let _data = {
            backgroundImage: _entity?.backgroundImage,
title: _entity?.title,
description: _entity?.description,
buttonLabel: _entity?.buttonLabel,
linkUrl: _entity?.linkUrl,
isActive: _entity?.isActive,
promoCode: _entity?.promoCode,
        };

        setLoading(true);
        try {
            
        const result = await client.service("promoSection").patch(_entity._id, _data);
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info promoSection updated successfully" });
        props.onEditResult(result);
        
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to update info");
            props.alert({ type: "error", title: "Edit info", message: "Failed to update info" });
        }
        setLoading(false);
    };

    const renderFooter = () => (
        <div className="flex justify-content-end">
            <Button label="save" className="p-button-text no-focus-effect" onClick={onSave} loading={loading} />
            <Button label="close" className="p-button-text no-focus-effect p-button-secondary" onClick={props.onHide} />
        </div>
    );

    const setValByKey = (key, val) => {
        let new_entity = { ..._entity, [key]: val };
        set_entity(new_entity);
        setError({});
    };

    

    return (
        <Dialog header="Edit Promo Section" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="promoSection-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="backgroundImage">backgroundImage:</label>
                <InputText id="backgroundImage" className="w-full mb-3 p-inputtext-sm" value={_entity?.backgroundImage} onChange={(e) => setValByKey("backgroundImage", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["backgroundImage"]) && (
              <p className="m-0" key="error-backgroundImage">
                {error["backgroundImage"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="title">title:</label>
                <InputText id="title" className="w-full mb-3 p-inputtext-sm" value={_entity?.title} onChange={(e) => setValByKey("title", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["title"]) && (
              <p className="m-0" key="error-title">
                {error["title"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="description">description:</label>
                <InputTextarea id="description" rows={5} cols={30} value={_entity?.description} onChange={ (e) => setValByKey("description", e.target.value)} autoResize  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["description"]) && (
              <p className="m-0" key="error-description">
                {error["description"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="buttonLabel">buttonLabel:</label>
                <InputText id="buttonLabel" className="w-full mb-3 p-inputtext-sm" value={_entity?.buttonLabel} onChange={(e) => setValByKey("buttonLabel", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["buttonLabel"]) && (
              <p className="m-0" key="error-buttonLabel">
                {error["buttonLabel"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="linkUrl">linkUrl:</label>
                <InputText id="linkUrl" className="w-full mb-3 p-inputtext-sm" value={_entity?.linkUrl} onChange={(e) => setValByKey("linkUrl", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["linkUrl"]) && (
              <p className="m-0" key="error-linkUrl">
                {error["linkUrl"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="isActive">isActive:</label>
                <Checkbox id="isActive" className="ml-3" checked={_entity?.isActive} onChange={ (e) => setValByKey("isActive", e.checked)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["isActive"]) && (
              <p className="m-0" key="error-isActive">
                {error["isActive"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="promoCode">promoCode:</label>
                <InputText id="promoCode" className="w-full mb-3 p-inputtext-sm" value={_entity?.promoCode} onChange={(e) => setValByKey("promoCode", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["promoCode"]) && (
              <p className="m-0" key="error-promoCode">
                {error["promoCode"]}
              </p>
            )}
          </small>
            </div>
                <div className="col-12">&nbsp;</div>
                <small className="p-error">
                {Array.isArray(Object.keys(error))
                ? Object.keys(error).map((e, i) => (
                    <p className="m-0" key={i}>
                        {e}: {error[e]}
                    </p>
                    ))
                : error}
            </small>
            </div>
        </Dialog>
    );
};

const mapState = (state) => {
    const { user } = state.auth;
    return { user };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(PromoSectionEditDialogComponent);
