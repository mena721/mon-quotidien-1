import os
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',CURL_CA_BUNDLE='/root/.ccr/ca-bundle.crt')
import rasterio,numpy as np,concurrent.futures as cf
from rasterio.windows import from_bounds
from rasterio.warp import reproject,Resampling
from rasterio.transform import from_origin
from PIL import Image
E0,N0,W,H=318000,5099990,4000,3600
B=(E0,N0-H*10,E0+W*10,N0)
def band(b):
    with rasterio.open(f'/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/32/T/LR/2023/5/S2{SAT}_32TLR_20230504_0_L2A/{b}.tif') as d: return d.read(1,window=from_bounds(*B,d.transform))
import urllib.request,re
SAT=re.search(r'S2(.)_32TLR_20230504_0',urllib.request.urlopen('https://sentinel-cogs.s3.us-west-2.amazonaws.com/?list-type=2&delimiter=/&prefix=sentinel-s2-l2a-cogs/32/T/LR/2023/5/').read().decode()).group(1)
def dem():
    o=np.zeros((H,W),'f4')
    with rasterio.open('/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N45_00_E006_00_DEM/Copernicus_DSM_COG_10_N45_00_E006_00_DEM.tif') as d:
        with rasterio.open('/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N45_00_E007_00_DEM/Copernicus_DSM_COG_10_N45_00_E007_00_DEM.tif') as d2, rasterio.open('/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N46_00_E006_00_DEM/Copernicus_DSM_COG_10_N46_00_E006_00_DEM.tif') as d3, rasterio.open('/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N46_00_E007_00_DEM/Copernicus_DSM_COG_10_N46_00_E007_00_DEM.tif') as d4:
            from rasterio.merge import merge
            a,t=merge([d,d2,d3,d4],bounds=(6.6,45.68,7.25,46.08));reproject(a[0],o,src_transform=t,src_crs=d.crs,dst_transform=from_origin(E0,N0,10,10),dst_crs='EPSG:32632',resampling=Resampling.cubic)
    return o
with cf.ThreadPoolExecutor(5) as ex:
    f=[ex.submit(band,b) for b in('B04','B03','B02','B08')]+[ex.submit(dem)];r=[x.result() for x in f]
np.savez('brut2.npz',rgb=np.stack(r[:3]),nir=r[3],z=r[4]);print(SAT,r[0].shape,r[0].min(),r[4].min(),r[4].max())



