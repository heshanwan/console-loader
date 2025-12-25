export const conoleLoaderMsg = (msg, isSuccess = true) => {
    console.log(`[$ld]: ${isSuccess ? '✅' : '❌'} ${msg}`)
}