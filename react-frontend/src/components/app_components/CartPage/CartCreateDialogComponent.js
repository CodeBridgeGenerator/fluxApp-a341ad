import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import initilization from "../../../utils/init";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { MultiSelect } from "primereact/multiselect";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { Calendar } from "primereact/calendar";
const quantityOptionsArray = [];
const quantityOptionsOptions = quantityOptionsArray.map((x) => ({ name: x, value: x }));

const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
      if (Object.hasOwnProperty.call(errorObj.errors, key)) {
        const element = errorObj.errors[key];
        if (element?.message) {
          errMsg[key] = element.message;
        }
      }
    }
    return errMsg.length ? errMsg : errorObj.message ? { error : errorObj.message} : {};
};

const CartCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [customerId, setCustomerId] = useState([])
const [productId, setProductId] = useState([])

    useEffect(() => {
        let init  = {};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [customerId,productId], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
        
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            cartId: _entity?.cartId,customerId: _entity?.customerId,selectedSize: _entity?.selectedSize,productName: _entity?.productName,quantityOptions: _entity?.quantityOptions,productId: _entity?.productId,productName: _entity?.productName,stockStatus: _entity?.stockStatus,estimatedDelivery: _entity?.estimatedDelivery,shippingAmount: _entity?.shippingAmount,orderTotal: _entity?.orderTotal,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("cart").create(_data);
        const eagerResult = await client
            .service("cart")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "customerId",
                    service : "userDetails",
                    select:["userId","fullName","phoneNumber","email","vouchers","gender","dateOfBirth"]},{
                    path : "productId",
                    service : "product",
                    select:["productId","productTitle","description","price","productImage","stockQuantity","color","size","review","totalReview","shippingInfo"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Cart updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Cart" });
        }
        setLoading(false);
    };

    

    

    useEffect(() => {
                    // on mount userDetails
                    client
                        .service("userDetails")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleUserDetailsId } })
                        .then((res) => {
                            setCustomerId(res.data.map((e) => { return { userId: `${e["userId"]}`,fullName: `${e["fullName"]}`,phoneNumber: `${e["phoneNumber"]}`,email: `${e["email"]}`,vouchers: `${e["vouchers"]}`,gender: `${e["gender"]}`,dateOfBirth: `${e["dateOfBirth"]}`, value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "UserDetails", type: "error", message: error.message || "Failed get userDetails" });
                        });
                }, []);

useEffect(() => {
                    // on mount product
                    client
                        .service("product")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleProductId } })
                        .then((res) => {
                            setProductId(res.data.map((e) => { return { productId: `${e["productId"]}`,productTitle: `${e["productTitle"]}`,description: `${e["description"]}`,price: `${e["price"]}`,productImage: `${e["productImage"]}`,stockQuantity: `${e["stockQuantity"]}`,color: `${e["color"]}`,size: `${e["size"]}`,review: `${e["review"]}`,totalReview: `${e["totalReview"]}`,shippingInfo: `${e["shippingInfo"]}`, value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Product", type: "error", message: error.message || "Failed get product" });
                        });
                }, []);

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

    const customerIdOptions = customerId.map((elem) => ({ name: elem.name, value: elem.value }));
const productIdOptions = productId.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Create Cart" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="cart-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="cartId">cartId:</label>
                <InputText id="cartId" className="w-full mb-3 p-inputtext-sm" value={_entity?.cartId} onChange={(e) => setValByKey("cartId", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["cartId"]) ? (
              <p className="m-0" key="error-cartId">
                {error["cartId"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="customerId">customerId:</label>
                <MultiSelect id="customerId" value={_entity?.customerId} options={customerIdOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("customerId", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["customerId"]) ? (
              <p className="m-0" key="error-customerId">
                {error["customerId"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="selectedSize">selectedSize:</label>
                <InputText id="selectedSize" className="w-full mb-3 p-inputtext-sm" value={_entity?.selectedSize} onChange={(e) => setValByKey("selectedSize", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["selectedSize"]) ? (
              <p className="m-0" key="error-selectedSize">
                {error["selectedSize"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="productName">productName:</label>
                <InputText id="productName" className="w-full mb-3 p-inputtext-sm" value={_entity?.productName} onChange={(e) => setValByKey("productName", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["productName"]) ? (
              <p className="m-0" key="error-productName">
                {error["productName"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="quantityOptions">quantityOptions:</label>
                <Dropdown id="quantityOptions" value={_entity?.quantityOptions} options={quantityOptionsOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("quantityOptions", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["quantityOptions"]) ? (
              <p className="m-0" key="error-quantityOptions">
                {error["quantityOptions"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="productId">productId:</label>
                <MultiSelect id="productId" value={_entity?.productId} options={productIdOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("productId", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["productId"]) ? (
              <p className="m-0" key="error-productId">
                {error["productId"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="productName">productName:</label>
                <InputText id="productName" className="w-full mb-3 p-inputtext-sm" value={_entity?.productName} onChange={(e) => setValByKey("productName", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["productName"]) ? (
              <p className="m-0" key="error-productName">
                {error["productName"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="stockStatus">stockStatus:</label>
                <InputNumber id="stockStatus" className="w-full mb-3" value={_entity?.stockStatus} onChange={(e) => setValByKey("stockStatus", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["stockStatus"]) ? (
              <p className="m-0" key="error-stockStatus">
                {error["stockStatus"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="estimatedDelivery">estimatedDelivery:</label>
                <Calendar id="estimatedDelivery" value={_entity?.estimatedDelivery?.map((d)=> new Date(d))} onChange={ (e) => setValByKey("estimatedDelivery", e.value)} showIcon selectionMode="range"  readOnlyInput hideOnRangeSelection  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["estimatedDelivery"]) ? (
              <p className="m-0" key="error-estimatedDelivery">
                {error["estimatedDelivery"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="shippingAmount">shippingAmount:</label>
                <InputText id="shippingAmount" className="w-full mb-3 p-inputtext-sm" value={_entity?.shippingAmount} onChange={(e) => setValByKey("shippingAmount", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["shippingAmount"]) ? (
              <p className="m-0" key="error-shippingAmount">
                {error["shippingAmount"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="orderTotal">orderTotal:</label>
                <InputNumber id="orderTotal" className="w-full mb-3" value={_entity?.orderTotal} onChange={(e) => setValByKey("orderTotal", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["orderTotal"]) ? (
              <p className="m-0" key="error-orderTotal">
                {error["orderTotal"]}
              </p>
            ) : null}
          </small>
            </div>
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

export default connect(mapState, mapDispatch)(CartCreateDialogComponent);
