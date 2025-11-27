import UserClass from "./UserClass";
import { Component } from "react";
class About extends Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <div>
        <h2>About Us in React</h2>
        <UserClass name={"Manivass"} />
        <UserClass name={"Manivass"} />
      </div>
    );
  }
}

export default About;
