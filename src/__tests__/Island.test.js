import { BrowserRouter } from "react-router-dom"
import { LearningProvider } from "../context/LearningContext"


const TestWrapper = ({children}) =>{
    <BrowserRouter>
        <LearningProvider>
            {children}
        </LearningProvider>
    </BrowserRouter>
};

test('render island with correct information', () =>{
    const mockisland = {
        name:"HMTL island",
        description : "Learn HTML",
        color:"#e44d26",
        icon:'🌐',
    };

    const mockProgress = {completed:1, total:3};

    render(<TestWrapper>
        <Island island={mockisland} islandKey="html" progress={mockProgress} />
    </TestWrapper>)
});