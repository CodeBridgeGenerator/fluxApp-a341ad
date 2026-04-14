/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from 'primereact/inputtext';
import { Checkbox } from 'primereact/checkbox';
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

const CategoryEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [productId, setProductId] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

    useEffect(() => {
                                    // on mount product
                                    client
                                        .service("product")
                                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleProductId } })
                                        .then((res) => {
                                            setProductId(res.data.map((e) => { return { productImage: `${e["productImage"]}`,productTitle: `${e["productTitle"]}`,price: `${e["price"]}`,description: `${e["description"]}`,stockQuantity: `${e["stockQuantity"]}`,color: `${e["color"]}`,size: `${e["size"]}`,review: `${e["review"]}`, value: e._id }}));
                                        })
                                        .catch((error) => {
                                            console.debug({ error });
                                            props.alert({ title: "Product", type: "error", message: error.message || "Failed get product" });
                                        });
                                }, []);

    const onSave = async () => {
        let _data = {
            brandId: _entity?.brandId,
brandName: _entity?.brandName,
gender: _entity?.gender,
color: _entity?.color,
isSale: _entity?.isSale,
productPrice: _entity?.productPrice,
productImage: _entity?.productImage,
        };

        setLoading(true);
        try {
            
        await client.service("category").patch(_entity._id, _data);
        const eagerResult = await client
            .service("category")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "productId",
                    service : "product",
                    select:["productImage","productTitle","price","description","stockQuantity","color","size","review"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info category updated successfully" });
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

    const productIdOptions = productId.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Category" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="category-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="brandId">brandId:</label>
                <InputText id="brandId" className="w-full mb-3 p-inputtext-sm" value={_entity?.brandId} onChange={(e) => setValByKey("brandId", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["brandId"]) && (
              <p className="m-0" key="error-brandId">
                {error["brandId"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="brandName">BrandName:</label>
                <InputText id="brandName" className="w-full mb-3 p-inputtext-sm" value={_entity?.brandName} onChange={(e) => setValByKey("brandName", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["brandName"]) && (
              <p className="m-0" key="error-brandName">
                {error["brandName"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="gender">gender:</label>
                <InputText id="gender" className="w-full mb-3 p-inputtext-sm" value={_entity?.gender} onChange={(e) => setValByKey("gender", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["gender"]) && (
              <p className="m-0" key="error-gender">
                {error["gender"]}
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
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="isSale">isSale:</label>
                <Checkbox id="isSale" className="ml-3" checked={_entity?.isSale} onChange={ (e) => setValByKey("isSale", e.checked)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["isSale"]) && (
              <p className="m-0" key="error-isSale">
                {error["isSale"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="productPrice">productPrice:</label>
                <InputText id="productPrice" className="w-full mb-3 p-inputtext-sm" value={_entity?.productPrice} onChange={(e) => setValByKey("productPrice", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["productPrice"]) && (
              <p className="m-0" key="error-productPrice">
                {error["productPrice"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="productId">productId:</label>
                <MultiSelect id="productId" value={_entity?.productId?.map((i) =>i._id)} options={productIdOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("productId", e.value)}  />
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

export default connect(mapState, mapDispatch)(CategoryEditDialogComponent);
