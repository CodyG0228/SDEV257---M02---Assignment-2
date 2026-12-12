import React, { useState } from "react";
import PropTypes from "prop-types";
import { View, Image } from "react-native";
import Placeholder from "./Placeholder";

function LazyImage(props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <View style={props.style}>
      <Placeholder loaded={loaded} {...props} />
      <Image {...props} onLoad={() => setLoaded(true)} />
    </View>
  );
}

LazyImage.propTypes = {
  style: PropTypes.shape({
    width: PropTypes.number.isRequired,
    height: PropTypes.number.isRequired,
  }),
};

export default LazyImage;
