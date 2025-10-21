import React, { FC } from "react";

interface HtmlRendererPropsTypes {
    htmlString: string;
};

const HtmlRenderer: FC<HtmlRendererPropsTypes> = ({ htmlString }) => {
    return (
        <div dangerouslySetInnerHTML={{ __html: htmlString }} />
    );
};

export default HtmlRenderer;