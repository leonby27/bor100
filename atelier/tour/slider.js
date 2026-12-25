export function slider(label,min,max,value,unit='',step=1){
 return '<label><span class="t-value">'+label+'<b>'+value+unit+'</b></span><input aria-label="'+label+'" type="range" min="'+min+'" max="'+max+'" value="'+value+'" step="'+step+'"></label>'
}
