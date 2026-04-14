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
import { InputNumber } from 'primereact/inputnumber';
import { MultiSelect } from 'primereact/multiselect';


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

const ProductEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [shippingInfo, setShippingInfo] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

    useEffect(() => {
                                    // on mount userDetails
                                    client
                                        .service("userDetails")
                                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleUserDetailsId } })
                                        .then((res) => {
                                            setShippingInfo(res.data.map((e) => { return { userId: `${e["userId"]}`,fullName: `${e["fullName"]}`,phoneNumber: `${e["phoneNumber"]}`,email: `${e["email"]}`,vouchers: `${e["vouchers"]}`,gender: `${e["gender"]}`,dateOfBirth: `${e["dateOfBirth"]}`, value: e._id }}));
                                        })
                                        .catch((error) => {
                                            console.debug({ error });
                                            props.alert({ title: "UserDetails", type: "error", message: error.message || "Failed get userDetails" });
                                        });
                                }, []);

    const onSave = async () => {
        let _data = {
            productId: _entity?.productId,
productTitle: _entity?.productTitle,
description: _entity?.description,
price: _entity?.price,
productImage: _entity?.productImage,
stockQuantity: _entity?.stockQuantity,
color: _entity?.color,
size: _entity?.size,
review: _entity?.review,
totalReview: _entity?.totalReview,
        };

        setLoading(true);
        try {
            
        await client.service("product").patch(_entity._id, _data);
        const eagerResult = await client
            .service("product")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "shippingInfo",
                    service : "userDetails",
                    select:["userId","fullName","phoneNumber","email","vouchers","gender","dateOfBirth"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info product updated successfully" });
        props.onEditResult(eagerResult.data[0]);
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

    const shippingInfoOptions = shippingInfo.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Product" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="product-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="productId">productId:</label>
                <InputText id="productId" className="w-full mb-3 p-inputtext-sm" value={_entity?.productId} onChange={(e) => setValByKey("productId", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["productId"]) && (
              <p className="m-0" key="error-productId">
                {error["productId"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="productTitle">productTitle:</label>
                <InputText id="productTitle" className="w-full mb-3 p-inputtext-sm" value={_entity?.productTitle} onChange={(e) => setValByKey("productTitle", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["productTitle"]) && (
              <p className="m-0" key="error-productTitle">
                {error["productTitle"]}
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
                <label htmlFor="price">price:</label>
                <InputText id="price" className="w-full mb-3 p-inputtext-sm" value={_entity?.price} onChange={(e) => setValByKey("price", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["price"]) && (
              <p className="m-0" key="error-price">
                {error["price"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="productImage">productImage:</label>
                <InputText className="w-full mb-3 p-inputtext-sm" value={_entity?.productImage} onChange={(e) => setValByKey("productImage", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["productImage"]) && (
              <p className="m-0" key="error-productImage">
                {error["productImage"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="stockQuantity">stockQuantity:</label>
                <InputNumber id="stockQuantity" className="w-full mb-3" value={_entity?.stockQuantity} onChange={(e) => setValByKey("stockQuantity", e.value)}  useGrouping={false} />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["stockQuantity"]) && (
              <p className="m-0" key="error-stockQuantity">
                {error["stockQuantity"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="color">color:</label>
                <InputText id="color" className="w-full mb-3 p-inputtext-sm" value={_entity?.color} onChange={(e) => setValByKey("color", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["color"]) && (
              <p className="m-0" key="error-color">
                {error["color"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="size">size:</label>
                <InputText id="size" className="w-full mb-3 p-inputtext-sm" value={_entity?.size} onChange={(e) => setValByKey("size", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["size"]) && (
              <p className="m-0" key="error-size">
                {error["size"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="review">review:</label>
                <InputNumber id="review" min={1} max={5} style={{width:"20rem"}} value={_entity?.review} onChange={ (e) => setValByKey("review", e.value)} cancel={false}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["review"]) && (
              <p className="m-0" key="error-review">
                {error["review"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="totalReview">totalReview:</label>
                <InputNumber id="totalReview" className="w-full mb-3 p-inputtext-sm" value={_entity?.totalReview} onChange={(e) => setValByKey("totalReview", e.value)}  useGrouping={false}/>
            </span>
            <small className="p-error">
            {!_.isEmpty(error["totalReview"]) && (
              <p className="m-0" key="error-totalReview">
                {error["totalReview"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="shippingInfo">shippingInfo:</label>
                <MultiSelect id="shippingInfo" value={_entity?.shippingInfo?.map((i) =>i._id)} options={shippingInfoOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("shippingInfo", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["shippingInfo"]) && (
              <p className="m-0" key="error-shippingInfo">
                {error["shippingInfo"]}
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

export default connect(mapState, mapDispatch)(ProductEditDialogComponent);
