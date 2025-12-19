import { Outlet } from "react-router-dom";
import { Button } from "antd-mobile";
const Layout = () => {
    return (
        <div>
            <Outlet />
            我是Layout
            <Button color="primary">全局</Button>
            <div className="purple">
                <Button color="primary">局部</Button>
            </div>
        </div>
    )
}

export default Layout;