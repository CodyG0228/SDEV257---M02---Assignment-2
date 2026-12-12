import React from "react";
import PropTypes from "prop-types";
import { Image } from "react-native";

const placeholder = require("./assets/placeholder.png");

function Placeholder(props) {
  if (props.loaded) {
    return null;
  } else {
    return <Image style={props.style} source={placeholder} />;
  }
}

Placeholder.propTypes = {
  loaded: PropTypes.bool.isRequired,
  style: PropTypes.object.isRequired,
};

export default Placeholder;
