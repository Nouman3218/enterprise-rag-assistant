import UploadBox from "./UploadBox";
import ChatHistory from "./ChatHistory";
import DocumentList from "./DocumentList";

export default function Sidebar(){

return(

<div className="sidebar">

<UploadBox/>

<hr/>

<ChatHistory/>

<hr/>

<DocumentList/>

</div>

);

}