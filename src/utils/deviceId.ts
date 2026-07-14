

export const  getDeviceId = () : string => {

    const storageKey = "Event_device_id";

    let deviceId = localStorage.getItem(storageKey);
    if ( !deviceId){
    deviceId =  Date.now().toString() +
      "-" +
      Math.random().toString(36).substring(2, 15);
        localStorage.setItem(storageKey, deviceId)

    }

    return deviceId;
}
