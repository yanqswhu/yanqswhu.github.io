// Add news items at the top. One dated article per day.
const news = `
    <article><time>Nov 07, 2026</time>
      <div>I am pleased to have been involved in the work on <a href="https://arxiv.org/abs/2610.35002" rel="external nofollow noopener" target="_blank">DUET4D: Self-Corrective Coupled Guidance for Sparse-View 4D Reconstruction</a> and <a href="https://arxiv.org/abs/2610.29699" rel="external nofollow noopener" target="_blank">AirPlayground: Benchmarking Aerial Navigation across Diverse Reconstructed Environments</a>.</div>
    </article>
    <article><time>Oct 24, 2026</time>
      <div>I was invited to deliver a talk at <a href="https://mp.weixin.qq.com/s?src=11&amp;timestamp=1792806664&amp;ver=7045&amp;signature=1PLfxjbiHc0B3KdCUp0irt6u30mQgUqAqSl2Ffxok*OqoG8ESA-eRcOeiY2mtoFgyIaioIyBetflx-ZFvQt7-eVYAUMELPXkbCvUAdq8EwYKNsJ8oguDdU3j3sOdV*dr&amp;new=1" rel="external nofollow noopener" target="_blank">UWA SUMMIT</a>, titled <em>From Gaussian Splatting to Spatial Intelligence: Scaling 3D spatial data across real-world workflows</em>.</div>
    </article>
    <article><time>Oct 16, 2026</time>
      <div>Passed the Project Management Professional (PMP) certification exam. This milestone marks a new step in my professional development, complementing my background in 3D reconstruction and photogrammetry.</div>
    </article>
    <article><time>Oct 01, 2026</time>
      <div>Contributed to the <a href="https://eugshang.github.io/Skytopia/" rel="external nofollow noopener" target="_blank">Skytopia</a> project. It explores the relationship between 3D Gaussian Splatting and simulation.</div>
    </article>
    <article><time>Sep 01, 2026</time>
      <div><a href="https://xgrids.cn/" rel="external nofollow noopener" target="_blank">XGRIDS</a> has launched <a href="https://xgrids.com/portalcam/intl" rel="external nofollow noopener" target="_blank">LCC Scan</a>, enabling users to create spatial models directly on their smartphones and ushering in a new era of 3D.</div>
    </article>
    <article><time>Jun 08, 2026</time>
      <div>I participated in the <a href="https://comentropy.org.cn/2026/post/29601" rel="external nofollow noopener" target="_blank">first UWA Alliance 3D Media Topic Group plenary meeting</a> in Xi’an, where I presented ultra-large-scene 3D Gaussian reconstruction and a flexible format framework that decouples coding from data organization.</div>
    </article>
    <article><time>Oct 27, 2025</time>
      <div>The project “Key Technologies and Applications for Efficient Reconstruction of Structured 3D Models in Complex Urban Scenes,” to which I contributed, received the First Prize of the 2025 <a href="https://www.cagis.org.cn/Uploads/file/20251027/1761550533824144.pdf" rel="external nofollow noopener" target="_blank">Geographic Information Science and Technology Progress Award</a>.</div>
    </article>
    <article><time>Oct 17, 2025</time>
      <div>I was invited to present “3D Spatial Intelligent Computing and Its Applications” at the <a href="https://mp.weixin.qq.com/s/MKBBkzH6Tv3yIJWI9jPp3Q" rel="external nofollow noopener" target="_blank">first session of Season 10 of CCF CAD/CG’s Industry Expert Dialogue</a>, sharing XGRIDS’ technical exploration and application practices in 3D spatial intelligence.</div>
    </article>
    <article><time>Sep 02, 2025</time>
      <div><a href="https://xgrids.cn/" rel="external nofollow noopener" target="_blank">XGRIDS</a> launched <a href="https://www.xgrids.com/intl/portalcam" rel="external nofollow noopener" target="_blank">PortalCam</a> for robust large-scale 3D Gaussian Splatting reconstruction. It makes high-quality spatial capture more accessible for real-world use.</div>
    </article>
    <article><time>Sep 01, 2025</time>
      <div><a href="https://doi.org/10.1080/10095020.2025.2541883" rel="external nofollow noopener" target="_blank">MeshSegNet</a> was published in <em>Geomatics and Spatial Information Science</em>. The work contributes to geometry-aware 3D scene understanding.</div>
    </article>
    <article><time>Jun 25, 2025</time>
      <div><a href="https://arxiv.org/abs/2506.15242" rel="external nofollow noopener" target="_blank">RA-NeRF</a> and <a href="https://arxiv.org/abs/2506.17636v1" rel="external nofollow noopener" target="_blank">Large-3DGS-Recon</a> were accepted to <a href="https://2025.ieee-iros.org/" rel="external nofollow noopener" target="_blank">IROS 2025</a>. The two papers explore neural rendering and large-scale 3D reconstruction.</div>
    </article>
    <article><time>Jan 02, 2025</time>
      <div>Joined <a href="https://xgrids.com/" rel="external nofollow noopener" target="_blank">XGRIDS</a> as a 3D Reconstruction Engineer. I contribute to spatial-intelligence products that bring research advances into practical 3D experiences.</div>
    </article>
    <article><time>Dec 31, 2024</time>
      <div>Graduated with a Ph.D. in Photogrammetry and Remote Sensing from Wuhan University. My doctoral thesis was <em>Key Technologies for Geometric Reconstruction from Multi-view Imagery</em>.</div>
    </article>
    <article><time>Dec 30, 2024</time>
      <div>Received a Ph.D. in Photogrammetry and Remote Sensing from Wuhan University. My doctoral research focused on 3D vision and photogrammetry.</div>
    </article>
    <article><time>Jul 01, 2023</time>
      <div>I joined the Hong Kong University of Science and Technology (Guangzhou) as a Research Assistant, working on NeRF-based pose and geometry reconstruction from sparse views.</div>
    </article>
    <article><time>Oct 11, 2022</time>
      <div>I contributed to the <a href="https://github.com/Jittor/JNeRF" rel="external nofollow noopener" target="_blank">JNeRF</a> open-source project and its algorithm-library update, and received a Tencent Open Source Talent Program task award for the Jittor project.</div>
    </article>
    <article><time>Aug 24, 2022</time>
      <div>I received the Third Prize in the Monocular Indoor Scene Depth Estimation competition at the 24th and 25th China Conference on Computer-Aided Design and Computer Graphics (CCF CAD/CG).</div>
    </article>
    <article><time>Aug 01, 2022</time>
      <div>I joined Hong Kong Baptist University as a remote Research Assistant, working on neural radiance field camera pose estimation and panorama depth estimation.</div>
    </article>
    <article><time>Jul 01, 2021</time>
      <div>I joined the Hong Kong University of Science and Technology as a Research Assistant, working on panorama depth estimation and multi-view stereo matching.</div>
    </article>
    <article><time>Sep 01, 2019</time>
      <div>Began my Ph.D. studies in Photogrammetry and Remote Sensing at the School of Geodesy and Geomatics, Wuhan University.</div>
    </article>
    <article><time>Jul 01, 2019</time>
      <div>Graduated with an M.Sc. in Photogrammetry and Remote Sensing from Wuhan University. My master’s thesis was <em>UAV Visual Localization Based on Reference Imagery</em>.</div>
    </article>
    <article><time>Aug 25, 2018</time>
      <div>My team, ICU More at Wuhan University, received the Third Prize in the Smart City Technology Challenge of the <a href="https://cpipc.acge.org.cn/sysFile/downFile.do?fileId=b8d27bbd62ed47da8cb57528d00d366a" rel="external nofollow noopener" target="_blank">5th China Graduate Smart City Technology and Creative Design Competition</a> for our project, “Occlusion-Aware Open-Set Face Recognition.”</div>
    </article>
    <article><time>Jun 01, 2018</time>
      <div>I interned at <a href="https://www.momenta.ai/" rel="external nofollow noopener" target="_blank">Beijing Momenta Technology Co., Ltd.</a> for three months, participating in a high-precision map reconstruction project for underground parking garages in low-speed scenarios. Based on semantic segmentation maps of ground lane markings, I worked on recovering the vehicle’s current pose and reconstructing lane-marking maps to support automated parking. I also researched vehicle relocalization against existing lane-marking maps to improve pose accuracy.</div>
    </article>
    <article><time>Aug 25, 2017</time>
      <div>My team, Freedom Alliance at Wuhan University, received the Second Prize in the Smart City Technology Challenge of the <a href="https://cpipc.acge.org.cn/cw/contestNews/detail/1/2c9088a36270ecc3016271a149f50022?page=11" rel="external nofollow noopener" target="_blank">4th China Graduate Smart City Technology and Creative Design Competition</a> for our project, “Pose Estimation and 3D Reconstruction of UAV Single-Video Flight Scenes.”</div>
    </article>
    <article><time>Sep 01, 2016</time>
      <div>Began my M.Sc. studies in Photogrammetry and Remote Sensing at the School of Geodesy and Geomatics, Wuhan University.</div>
    </article>
    <article><time>Jul 01, 2016</time>
      <div>Graduated with a B.Eng. in Geomatics Engineering from Wuhan University. My undergraduate thesis was <em>A Study on Control-free Rapid Mosaicking of Sequential Images</em>.</div>
    </article>
    <article><time>Sep 01, 2012</time>
      <div>Began my B.Eng. studies in Geomatics Engineering at the School of Geodesy and Geomatics, Wuhan University.</div>
    </article>
  `

const articles = news.match(/    <article>[\s\S]*?<\/article>/g)
if (typeof module !== 'undefined') module.exports = articles
else refreshList(articles.slice(0, Number(document.currentScript.dataset.limit) || articles.length).join('\n'))
