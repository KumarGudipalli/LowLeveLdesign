import React from "react";
import Body from "../component/shimmer/body";
import ProtectedLayout from "../protected/layout";

function home() {
  return (
    <ProtectedLayout>
      <div>
        <Body />
      </div>
    </ProtectedLayout>
  );
}

export default home;
