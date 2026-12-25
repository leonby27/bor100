// Offline diffuse light transport in centimetres. Build with a C++17 compiler.
#include <vector>
#include <array>
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <atomic>
#include <thread>
using namespace std;
struct Vec {
 float x,y,z;
 float operator[](int a)const{return a==0?x:a==1?y:z;}
 Vec operator+(Vec b)const{return {x+b.x,y+b.y,z+b.z};}
 Vec operator-(Vec b)const{return {x-b.x,y-b.y,z-b.z};}
 Vec operator*(Vec b)const{return {x*b.x,y*b.y,z*b.z};}
 Vec operator*(float v)const{return {x*v,y*v,z*v};}
 float dot(Vec v)const{return x*v.x+y*v.y+z*v.z;}
 Vec cross(Vec b)const{return {y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
 Vec unit()const{return *this*(1.f/sqrtf(max(1.e-16f,dot(*this))));}
};
Vec lo(Vec a,Vec b){return {min(a.x,b.x),min(a.y,b.y),min(a.z,b.z)};}
Vec hi(Vec a,Vec b){return {max(a.x,b.x),max(a.y,b.y),max(a.z,b.z)};}
struct Point{Vec p,n,albedo;};
struct Tri{int a,b,c; Vec center;};
struct Node{Vec l={1e7,1e7,1e7},h={-1e7,-1e7,-1e7};int start,end,child=-1;};
vector<Point> points;
vector<Tri> faces;
vector<Node> tree;
void build(int i,int start,int end){
 auto& node=tree[i];node.start=start;node.end=end;
 Vec low=node.l,high=node.h;
 for(int k=start;k<end;k++){
  auto &f=faces[k];
  for(int j:{f.a,f.b,f.c}){
   node.l=lo(node.l,points[j].p);
   node.h=hi(node.h,points[j].p);
  }
  low=lo(low,f.center); high=hi(high,f.center);
 }
 if(end-start<=6)return;
 Vec v=high-low;
 int axis=(v.x>v.y?0:1); if(v[axis]<v.z)axis=2;
 int mid=(start+end)/2;
 nth_element(faces.begin()+start,faces.begin()+mid,faces.begin()+end,[axis](auto& a,auto& b){return a.center[axis]<b.center[axis];});
 int c=node.child=tree.size();tree.resize(c+2);
 build(c,start,mid);build(c+1,mid,end);
}
struct Hit{float distance;int face=-1;float u,v;};
Hit trace(Vec p,Vec d,float limit=10000,bool any=false){
 Vec inv={1/(d.x+1e-12f),1/(d.y+1e-12f),1/(d.z+1e-12f)};
 Hit hit{limit};
 int stack[80]={0},top=1;
 while(top){
  auto& node=tree[stack[--top]];
  Vec a=(node.l-p)*inv,b=(node.h-p)*inv,m=lo(a,b),M=hi(a,b);
  if(max(max(m.x,m.y),max(m.z,.015f))>min(min(M.x,M.y),min(M.z,hit.distance)))continue;
  if(node.child>=0){
    int c=node.child;
    Vec delta=tree[c+1].l+tree[c+1].h-tree[c].l-tree[c].h;
    int side=delta.dot(d)<0;
    stack[top++]=c+1-side; stack[top++]=c+side; continue;
  }
  for(int j=node.start;j<node.end;j++){
    auto& t=faces[j];
    Vec A=points[t.a].p, e=points[t.b].p-A, f=points[t.c].p-A,h=d.cross(f);
    float det=e.dot(h);if(fabsf(det)<1.e-8f)continue;
    Vec s=p-A;
    float u=s.dot(h)/det;
    if(u<0||u>1)continue;
    Vec q=s.cross(e); float v=d.dot(q)/det;
    if(v<0||u+v>1)continue;
    float dist=f.dot(q)/det;
    if(dist>.015f&&dist<hit.distance){hit={dist,j,u,v}; if(any)return hit;}
  }
 }
 return hit;
}
const Vec sun=Vec{.49f,.455f,1}.unit();
const Vec white={1,1,1};
const Vec lamps[]={{485,225,249},{150,363,250},{430,363,250},{672,363,250},{200,166,245},{666,144,245},{884,162,245},{186,590,245},{552,588,245},{1104,202,245},{820,537,245},{1110,630,245},{983,400,166},{484,38,243},{1166,152,144},{1166,235,144},{765,226,194},{57,492,93},{57,714,93}};
vector<Vec> light;
vector<vector<int>> neighbours;
void sample(int idx,Vec& value,int rays,int pass){
 auto& pt=points[idx]; Vec n=pt.n,p=pt.p+n*.24f;
 Vec up=fabsf(n.y)>.94f?Vec{1,0,0}:Vec{0,1,0};
 Vec tangent=n.cross(up).unit(),side=n.cross(tangent);
 Vec sum={};
 float angle=(idx*2654435761u)*1.462918e-9f;
 for(int j=0;j<rays;j++){
   float r=(j+.5f)/rays,phi=j*2.39996323f+angle;
   Vec d=n*sqrtf(1-r)+(tangent*cosf(phi)+side*sinf(phi))*sqrtf(r);
   auto hit=trace(p,d);
   if(hit.face<0){
     if(!pass)sum=sum+(d.y>0?Vec{1.75,2.15,2.85}:Vec{.85,.89,.73});
   }else{
     auto &f=faces[hit.face];
     if(pass){
       Vec bounce=light[f.a]*(1-hit.u-hit.v)+light[f.b]*hit.u+light[f.c]*hit.v;
       sum=sum+bounce*points[f.a].albedo;
     }else{
       // Diffuse fill from multiple later bounces with distance falloff.
       float t=hit.distance;
       sum=sum+Vec{.129,.125,.12}*(t/(t+53));
       if(t>3){
         Vec q=p+d*t;
         Vec normal=points[f.a].n*(1-hit.u-hit.v)+points[f.b].n*hit.u+points[f.c].n*hit.v;
         float c=normal.dot(sun);
         if(c>0&&normal.dot(d)<0&&trace(q+normal*.35f,sun,2000,true).face<0)
           sum=sum+points[f.a].albedo*Vec{3.15,2.38,1.58}*c;
       }
     }
   }
 }
 value=sum*(1.f/rays);
 if(pass)return;
 value=value+Vec{.019,.018,.018};
 for(auto lamp:lamps){
   Vec l=lamp-p; l.x-=625; l.z-=400;
   float t=l.dot(l);
   if(t>115600||n.dot(l)<0)continue;
   float len=sqrtf(t);
   if(trace(p,l.unit(),len,true).face<0){
     float f=max(0.f,1-t/115600);
     float power=lamp.y<100?2550:lamp.y<150?3050:lamp.y<200?7700:3800;
     if(l.y<0)power*=.09;
     value=value+Vec{1,.806,.595}*(power*f*f*n.dot(l.unit())/(t+3000));
   }
 }
}
int main(int argc,char** argv){
 int nv,nt;
 if(fread(&nv,4,1,stdin)!=1||fread(&nt,4,1,stdin)!=1)return 1;
 points.resize(nv);light.resize(nv);neighbours.resize(nv);
 if(fread(points.data(),sizeof(Point),nv,stdin)!=nv)return 1;
 for(int i=0;i<nt;i++){
  Tri t; if(fread(&t,4,3,stdin)!=3)return 1;
  t.center=(points[t.a].p+points[t.b].p+points[t.c].p)*(1.f/3);
  faces.push_back(t);
  for(auto a:{t.a,t.b,t.c})for(auto b:{t.a,t.b,t.c})if(a!=b)neighbours[a].push_back(b);
 }
 fprintf(stderr,"%d vertices, %d triangles\n",nv,nt);
 tree.resize(1);build(0,0,nt);
 vector<Vec> result(nv),total(nv);
 for(int pass=0;pass<=2;pass++){
   vector<thread> workers;
   atomic<int> cursor=0;
   for(int j=0;j<min(12u,thread::hardware_concurrency());j++)workers.emplace_back([&]{
     for(;;){
       int start=cursor.fetch_add(128);if(start>=nv)break;
       for(int i=start;i<min(start+128,nv);i++)sample(i,result[i],max(8,atoi(argv[1])/(pass+1)),pass);
     }
   });
   for(auto& w:workers)w.join();
   auto copy=result;
   for(int i=0;i<nv;i++){
     Vec s={};
     for(auto j:neighbours[i])s=s+copy[j];
     if(neighbours[i].size())result[i]=copy[i]*.55f+s*(.45f/neighbours[i].size());
   }
   // Only energy from the previous bounce can scatter into the next.
   for(int i=0;i<nv;i++){
     light[i]=result[i]*(pass?.83f:1.f);
     total[i]=total[i]+light[i];
   }
   fprintf(stderr,"pass %d done\n",pass);
 }
 for(auto v:total)for(float a:{v.x,v.y,v.z})putchar(min(255,int(153*sqrtf(a))));
}
