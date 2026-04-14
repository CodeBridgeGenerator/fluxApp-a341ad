import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { classNames } from "primereact/utils";
import { Button } from "primereact/button";
import { TabView, TabPanel } from "primereact/tabview";
import { SplitButton } from "primereact/splitbutton";
import client from "../../../services/restClient";
import CommentsSection from "../../common/CommentsSection";
import ProjectLayout from "../../Layouts/ProjectLayout";

import { Badge } from 'primereact/badge';
import { Calendar } from 'primereact/calendar';

const SingleCartPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [customerId, setCustomerId] = useState([]);
const [productId, setProductId] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("cart")
            .get(urlParams.singleCartId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"customerId","productId"] }})
            .then((res) => {
                set_entity(res || {});
                const customerId = Array.isArray(res.customerId)
            ? res.customerId.map((elem) => ({ _id: elem._id, userId: elem.userId }))
            : res.customerId
                ? [{ _id: res.customerId._id, userId: res.customerId.userId }]
                : [];
        setCustomerId(customerId);
const productId = Array.isArray(res.productId)
            ? res.productId.map((elem) => ({ _id: elem._id, productId: elem.productId }))
            : res.productId
                ? [{ _id: res.productId._id, productId: res.productId.productId }]
                : [];
        setProductId(productId);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "Cart", type: "error", message: error.message || "Failed get cart" });
            });
    }, [props,urlParams.singleCartId]);


    const goBack = () => {
        navigate("/app/cart");
    };

      const toggleHelpSidebar = () => {
    setHelpSidebarVisible(!isHelpSidebarVisible);
  };

  const copyPageLink = () => {
    const currentUrl = window.location.href;

    navigator.clipboard
      .writeText(currentUrl)
      .then(() => {
        props.alert({
          title: "Link Copied",
          type: "success",
          message: "Page link copied to clipboard!",
        });
      })
      .catch((err) => {
        console.error("Failed to copy link: ", err);
        props.alert({
          title: "Error",
          type: "error",
          message: "Failed to copy page link.",
        });
      });
  };

    const menuItems = [
        {
            label: "Copy link",
            icon: "pi pi-copy",
            command: () => copyPageLink(),
        },
        {
            label: "Help",
            icon: "pi pi-question-circle",
            command: () => toggleHelpSidebar(),
        },
    ];

    return (
        <ProjectLayout>
        <div className="col-12 flex flex-column align-items-center">
            <div className="col-12">
                <div className="flex align-items-center justify-content-between">
                <div className="flex align-items-center">
                    <Button className="p-button-text" icon="pi pi-chevron-left" onClick={() => goBack()} />
                    <h3 className="m-0">Cart</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>cart/{urlParams.singleCartId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">cartId</label><p className="m-0 ml-3" >{_entity?.cartId}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">selectedSize</label><p className="m-0 ml-3" >{_entity?.selectedSize}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">productName</label><p className="m-0 ml-3" >{_entity?.productName}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">productName</label><p className="m-0 ml-3" >{_entity?.productName}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">stockStatus</label><p className="m-0 ml-3" ><Badge id="stockStatus" value={Number(_entity?.stockStatus)}/></p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">estimatedDelivery</label><p id="estimatedDelivery" className="m-0 ml-3" ><Calendar id="estimatedDelivery" value={_entity?.estimatedDelivery?.map((d)=> new Date(d))} selectionMode="range"  /></p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">shippingAmount</label><p className="m-0 ml-3" >{_entity?.shippingAmount}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">orderTotal</label><p className="m-0 ml-3" ><Badge id="orderTotal" value={Number(_entity?.orderTotal)}/></p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">customerId</label>
                    {customerId.map((elem) => (
                        <Link key={elem._id} to={`/userDetails/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.userId}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">productId</label>
                    {productId.map((elem) => (
                        <Link key={elem._id} to={`/product/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.productId}</p>
                            </div>
                        </Link>
                    ))}</div>

                    <div className="col-12">&nbsp;</div>
                </div>
            </div>
         </div>

      


      <CommentsSection
        recordId={urlParams.singleCartId}
        user={props.user}
        alert={props.alert}
        serviceName="cart"
      />
      <div
        id="rightsidebar"
        className={classNames("overlay-auto z-1 surface-overlay shadow-2 absolute right-0 w-20rem animation-duration-150 animation-ease-in-out", { "hidden" : !isHelpSidebarVisible })}
        style={{ top: "60px", height: "calc(100% - 60px)" }}
      >
        <div className="flex flex-column h-full p-4">
          <span className="text-xl font-medium text-900 mb-3">Help bar</span>
          <div className="border-2 border-dashed surface-border border-round surface-section flex-auto"></div>
        </div>
      </div>
      </div>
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

export default connect(mapState, mapDispatch)(SingleCartPage);
