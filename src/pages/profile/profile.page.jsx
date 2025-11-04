import { useContext } from 'react';


import './profile.page.css';
import AppDataContext from '../../utils/context/addDataContext';

const ProfilePage = () => {
    const { appData } = useContext(AppDataContext);

    const { personalInfo } = appData

return(
    <main>
    <img className="cv-photo" src="https://media.licdn.com/dms/image/v2/D4E03AQFPu0WzI_VlIw/profile-displayphoto-crop_800_800/B4EZoRLyv3IMAI-/0/1761224896034?e=1763596800&v=beta&t=twlfjDMTkqRXJySrwQgPSVHMnjhxXieNwlpONH2D1Ko" alt="Profile" />
    <h2 className="cv-name">{personalInfo.name}</h2>
    <p className="cv-description">Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Sed convallis magna eu sem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Fusce dui leo, imperdiet in, aliquam sit amet, feugiat eu, orci. Pellentesque arcu. Praesent dapibus. Nullam feugiat, turpis at pulvinar vulputate, erat libero tristique tellus, nec bibendum odio risus sit amet ante.</p>
    <p>Fusce nibh. Sed convallis magna eu sem. Nunc dapibus tortor vel mi dapibus sollicitudin. Pellentesque arcu. Nulla non lectus sed nisl molestie malesuada. Fusce aliquam vestibulum ipsum. Etiam egestas wisi a erat. Duis ante orci, molestie vitae vehicula venenatis, tincidunt ac pede. Fusce tellus. Nullam lectus justo, vulputate eget mollis sed, tempor sed magna. Aliquam in lorem sit amet leo accumsan lacinia. Fusce aliquam vestibulum ipsum.</p>
</main>
) 
}

export default ProfilePage;