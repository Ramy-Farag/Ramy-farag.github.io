// Entries are displayed in this order. Separate authors with semicolons.
// "link" may lead to an open-access manuscript. The DOI, when present, is used for citations.
const iros = "IEEE/RSJ International Conference on Intelligent Robots and Systems";
const cvprw = "IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops";
const papers = [
  {
    id:"adaptnet",year:2026,key:"farag2026adaptive",topics:["ml"],type:"misc",
    title:"Adaptive Deformable Features for Leaf Vein Segmentation",
    authors:"Ramy Farag;Guilherme N. DeSouza",
    venue:"CVPPA at ECCV · Extended abstract",book:"11th Workshop on Computer Vision in Plant Phenotyping and Agriculture (CVPPA), ECCV 2026, extended abstract",
    link:"https://cvppa2026.github.io/proceedings#extended-abstracts",linkLabel:"Proceedings",
    heading:"Leaf vein segmentation",area:"Machine learning"
  },
  {
    id:"egsa",year:2025,key:"omotara2025egsa",topics:["ml","robotics"],type:"preprint",
    title:"EGSA-PT: Edge-Guided Spatial Attention with Progressive Training for Monocular Depth Estimation and Segmentation of Transparent Objects",
    authors:"Gbenga Omotara;Ramy Farag;Seyed Mohamad Ali Tousi;Guilherme N. DeSouza",
    venue:"arXiv · Preprint",arxiv:"2511.14970",link:"https://arxiv.org/abs/2511.14970",linkLabel:"arXiv"
  },
  {
    id:"ik25",year:2025,key:"dembys2025lbe",topics:["robotics","ml"],
    title:"LBE-DDIK: Is One Model Good Enough to Learn-By-Example the Inverse Kinematics of Multiple Serial Robots?",
    authors:"Jacket Demby's;Ramy Farag;Seyed Mohamad Ali Tousi;Gbenga Omotara;Guilherme N. DeSouza",
    venue:"IEEE/RSJ IROS",book:iros,pages:"7512--7519",doi:"10.1109/IROS60139.2025.11247508",
    heading:"One model for many robot arms",area:"Robotics"
  },
  {
    id:"vlm",year:2025,key:"tousi2025combining",topics:["ml"],
    title:"Combining Vision-Language Models and Weak Supervision for Nuanced Vision Classification Tasks",
    authors:"Seyed Mohamad Ali Tousi;Jacket Demby's;Ramy Farag;Gbenga Omotara;Guilherme N. DeSouza",
    venue:"CVPR Workshops · FGVC",book:cvprw,doi:"10.1109/CVPRW67362.2025.00201",
    link:"https://openaccess.thecvf.com/content/CVPR2025W/FGVC/papers/Tousi_Combining_Vision-Language_Models_and_Weak_Supervision_for_Nuanced_Vision_Classification_CVPRW_2025_paper.pdf"
  },
  {
    id:"gully",year:2025,key:"tousi2025zero",topics:["ml"],
    title:"A Zero-Shot Learning Approach for Ephemeral Gully Detection from Remote Sensing using Vision Language Models",
    authors:"Seyed Mohamad Ali Tousi;Ramy Farag;Jacket Demby's;Gbenga Omotara;John A. Lory;Guilherme N. DeSouza",
    venue:"WACV Workshops · GeoCV",book:"IEEE/CVF Winter Conference on Applications of Computer Vision Workshops",doi:"10.1109/WACVW65960.2025.00054",pages:"432--441",
    link:"https://openaccess.thecvf.com/content/WACV2025W/GeoCV/papers/Tousi_A_Zero-Shot_Learning_Approach_for_Ephemeral_Gully_Detection_from_Remote_WACVW_2025_paper.pdf",
    heading:"Mapping erosion from above",area:"Vision–language models"
  },
  {
    id:"ik24",year:2024,key:"dembys2024inverse",topics:["robotics","ml"],
    title:"Inverse Kinematics of Robotic Manipulators Using a New Learning-by-Example Method",
    authors:"Jacket Demby's;Ramy Farag;Guilherme N. DeSouza",
    venue:"IEEE/RSJ IROS",book:iros,pages:"9534--9541",doi:"10.1109/IROS58592.2024.10802048",link:"https://vigir.missouri.edu/Publications/pdf/IROS_2024_Jacket.pdf"
  },
  {
    id:"xmnet",year:2024,key:"farag2024xmnet",topics:["ml"],
    title:"XMNet: XGBoost with Multitasking Network for Classification and Segmentation of Ultra-Fine-Grained Datasets",
    authors:"Ramy Farag;Jacket Demby's;Muhammad Arifuzzaman;Guilherme N. DeSouza",
    venue:"IEEE IJCNN",book:"International Joint Conference on Neural Networks",doi:"10.1109/IJCNN60899.2024.10651093",pages:"1--6"
  },
  {
    id:"sam",year:2024,key:"farag2024efficientnet",topics:["healthcare","ml"],
    title:"EfficientNet-SAM: A Novel EffecientNet with Spatial Attention Mechanism for COVID-19 Detection in Pulmonary CT Scans",
    authors:"Ramy Farag;Parth Upadhay;Jacket Demby's;Yixiang Gao;Katherin Garces Montoya;Seyed Mohamad Ali Tousi;Gbenga Omotara;Guilherme N. DeSouza",
    venue:"CVPR Workshops · DEF-AI-MIA",book:cvprw,pages:"5200--5206",doi:"10.1109/CVPRW63382.2024.00528",
    link:"https://openaccess.thecvf.com/content/CVPR2024W/DEF-AI-MIA/papers/Farag_EfficientNet-SAM_A_Novel_EffecientNet_with_Spatial_Attention_Mechanism_for_COVID-19_CVPRW_2024_paper.pdf",
    heading:"COVID-19 detection in CT scans",area:"Medical imaging"
  },
  {
    id:"pose",year:2021,key:"abdelaal2021uncalibrated",topics:["robotics","ml"],type:"article",
    title:"Uncalibrated stereo vision with deep learning for 6-DOF pose estimation for a robot arm system",
    authors:"Mahmoud Abdelaal;Ramy M. A. Farag;Mohamed S. Saad;Ahmed Bahgat;Hassan M. Emara;Ayman El-Dessouki",
    venue:"Robotics and Autonomous Systems",book:"Robotics and Autonomous Systems",vol:"145",pages:"103847",doi:"10.1016/j.robot.2021.103847"
  },
  {
    id:"prostheses",year:2020,key:"hou2020scalable",topics:["healthcare"],type:"article",
    title:"A scalable data transmission scheme for implantable optogenetic visual prostheses",
    authors:"Zhenyang Hou;Walid Al-Atabany;Ramy Farag;Quoc C. Vuong;Andrey Mokhov;Patrick Degenaar",
    venue:"Journal of Neural Engineering",book:"Journal of Neural Engineering",vol:"17",issue:"5",pages:"055001",doi:"10.1088/1741-2552/abaf2e",
    heading:"Retinal prostheses",area:"Biomedical engineering"
  },
  {
    id:"haptic",year:2020,key:"farag2020trajectory",topics:["healthcare","robotics"],
    title:"Real-Time Trajectory Control of Potential Drug Carrier Using Pantograph “Experimental Study”",
    authors:"Ramy M. A. Farag;Ibrahim M. Badawy;Fady Magdy;Zakaria Mahmoud;Mohamed Sallam",
    venue:"AISI",book:"Proceedings of the International Conference on Advanced Intelligent Systems and Informatics 2020",pages:"305--313",doi:"10.1007/978-3-030-58669-0_28"
  },
  {
    id:"stereo",year:2020,key:"farag2020microscale",topics:["ml","robotics"],
    title:"Microscale Precision of 6DOF Localization Rectification of Low-End Stereo Vision Using Deep Learning",
    authors:"Ramy M. A. Farag;Mohamed S. Saad;Hassan M. Emara;Ahmed Bahgat",
    venue:"IEEE ISIE · Best Paper Award (Mechatronics and Robotics 01 session)",book:"IEEE 29th International Symposium on Industrial Electronics",pages:"549--554",doi:"10.1109/ISIE45063.2020.9152567"
  }
];
