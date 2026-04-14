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

import CategoryPage from "../CategoryPage/CategoryPage";
import CartPage from "../CartPage/CartPage";
import { Badge } from 'primereact/badge';
import { Rating } from 'primereact/rating';

const SingleProductPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [shippingInfo, setShippingInfo] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("product")
            .get(urlParams.singleProductId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"shippingInfo"] }})
            .then((res) => {
                set_entity(res || {});
                const shippingInfo = Array.isArray(res.shippingInfo)
            ? res.shippingInfo.map((elem) => ({ _id: elem._id, userId: elem.userId }))
            : res.shippingInfo
                ? [{ _id: res.shippingInfo._id, userId: res.shippingInfo.userId }]
                : [];
        setShippingInfo(shippingInfo);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "Product", type: "error", message: error.message || "Failed get product" });
            });
    }, [props,urlParams.singleProductId]);


    const goBack = () => {
        navigate("/app/product");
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
                    <h3 className="m-0">Product</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>product/{urlParams.singleProductId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">productId</label><p className="m-0 ml-3" >{_entity?.productId}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">productTitle</label><p className="m-0 ml-3" >{_entity?.productTitle}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">description</label><p className="m-0 ml-3" >{_entity?.description}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">price</label><p className="m-0 ml-3" >{_entity?.price}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">productImage</label><p><img id="productImage" src={_entity?.productImage} className="m-0 ml-3" width={300}  /></p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">stockQuantity</label><p className="m-0 ml-3" ><Badge id="stockQuantity" value={Number(_entity?.stockQuantity)}/></p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">color</label><p className="m-0 ml-3" >{_entity?.color}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">size</label><p className="m-0 ml-3" >{_entity?.size}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">review</label><p className="m-0 ml-3" ><Rating id="review" value={Number(_entity?.review)} /></p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">totalReview</label><p className="m-0 ml-3" >{Number(_entity?.totalReview)}</p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">shippingInfo</label>
                    {shippingInfo.map((elem) => (
                        <Link key={elem._id} to={`/userDetails/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.userId}</p>
                            </div>
                        </Link>
                    ))}</div>

                    <div className="col-12">&nbsp;</div>
                </div>
            </div>
         </div>

      
    <div className="col-12 mt-2">
        <TabView>
        
                    <TabPanel header="Category" leftIcon="pi pi-building-columns mr-2">
                        <CategoryPage/>
                    </TabPanel>
                    

                    <TabPanel header="Cart" leftIcon="pi pi-building-columns mr-2">
                        <CartPage/>
                    </TabPanel>
                    
        </TabView>
    </div>


      <CommentsSection
        recordId={urlParams.singleProductId}
        user={props.user}
        alert={props.alert}
        serviceName="product"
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

export default connect(mapState, mapDispatch)(SingleProductPage);
