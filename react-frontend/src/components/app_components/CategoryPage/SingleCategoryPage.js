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


const SingleCategoryPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [productId, setProductId] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("category")
            .get(urlParams.singleCategoryId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"productId"] }})
            .then((res) => {
                set_entity(res || {});
                const productId = Array.isArray(res.productId)
            ? res.productId.map((elem) => ({ _id: elem._id, productImage: elem.productImage }))
            : res.productId
                ? [{ _id: res.productId._id, productImage: res.productId.productImage }]
                : [];
        setProductId(productId);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "Category", type: "error", message: error.message || "Failed get category" });
            });
    }, [props,urlParams.singleCategoryId]);


    const goBack = () => {
        navigate("/app/category");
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
                    <h3 className="m-0">Category</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>category/{urlParams.singleCategoryId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">brandId</label><p className="m-0 ml-3" >{_entity?.brandId}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">BrandName</label><p className="m-0 ml-3" >{_entity?.brandName}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">gender</label><p className="m-0 ml-3" >{_entity?.gender}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">color</label><p className="m-0 ml-3" >{_entity?.color}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">isSale</label><p className="m-0" ><i id="isSale" className={`pi ${_entity?.isSale?"pi-check": "pi-times"}`}  ></i></p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">productPrice</label><p className="m-0 ml-3" >{_entity?.productPrice}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">productImage</label><p><img id="productImage" src={_entity?.productImage} className="m-0 ml-3" width={300}  /></p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">productId</label>
                    {productId.map((elem) => (
                        <Link key={elem._id} to={`/product/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.productImage}</p>
                            </div>
                        </Link>
                    ))}</div>

                    <div className="col-12">&nbsp;</div>
                </div>
            </div>
         </div>

      


      <CommentsSection
        recordId={urlParams.singleCategoryId}
        user={props.user}
        alert={props.alert}
        serviceName="category"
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

export default connect(mapState, mapDispatch)(SingleCategoryPage);
