import axios from "axios";
import Cookies from "js-cookie";

class AxiosService {
  async get(endpoint, token = null) {
    const config = this.setUpGetConfig(endpoint, token);
    return await this.exec(config);
  }

  setUpGetConfig(endpoint) {
    const object = {
      method: "get",
      maxBodyLength: Infinity,
      url: `https://api.pdds.forgge.site${endpoint}`,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (Cookies.get("token")) {
      object["Authorization"] = `Bearer ${Cookies.get("token")}`;
    }

    return object;
  }

  async exec(config) {
    try {
      const response = await axios.request(config);
      return response;
    } catch (error) {
      console.log(error);
    }
  }
}

export default new AxiosService();
