// Bookmarks from the original viewer used the root URL.
{
 const openProject=()=>{
  if(/^#(walk|3d|garden|facades|section|engineering|structure|stages|cost|assembly|manual)(\/|$)/.test(location.hash))
   location.replace('project.html'+location.hash)
 }
 openProject()
 window.addEventListener('hashchange',openProject)
}
