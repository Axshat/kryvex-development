import React, {useState} from "react";
import {createRoot} from "react-dom/client";
import {Provider} from "react-redux";
import {configureStore} from "@reduxjs/toolkit";
import "./src/styles/global.css";
import Direct from "./src/features/user/pages/network/UserDirectMember";
import Tree from "./src/features/user/pages/network/UserReferralTree";
const members=[{id:1,username:"alex.morgan",email:"alex@example.com",is_active:"active",active_plan:10100,created_at:"2026-12-24"},{id:2,username:"taylor",email:"taylor@example.com",is_active:"inactive",active_plan:10050,created_at:"2026-12-22"}];
const state={auth:{auth:{id:0,username:"demo",is_active:"active",active_plan:500}},referralTree:{loading:false,referralTree:members,treeData:members.map(m=>({...m,referrals:[{id:3,username:"sam",is_active:"active",active_plan:250}]}))}};
const store=configureStore({reducer:()=>state});
function Preview(){const [tree,setTree]=useState(false);return <div className="nweb-user-shell p-4"><button onClick={()=>setTree(false)}>Directory</button> <button onClick={()=>setTree(true)}>Tree</button>{tree?<Tree/>:<Direct/>}</div>}
createRoot(document.getElementById("root")).render(<Provider store={store}><Preview/></Provider>);
