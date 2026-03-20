var chatConfig = KoreChatSDK.chatConfig;
var chatWindow = KoreChatSDK.chatWindow;
let botOptions=chatConfig.botOptions;

userIdentity = crypto.randomUUID();

botOptions.assertion = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwiY2xpZW50SWQiOiJjcy1kMjUxZjUzYS0wNmM4LTVlYjEtYjEzMS03NjUzMjkwZmZjMzgifQ.jz9JvDuOn9NA45zz7Iy4Y1rtCIj8s-uyA-hoCXHffeQ";
 botOptions.userIdentity = userIdentity;
 botOptions.botInfo = { name: "Crawler Test", "_id": "st-0789b36e-5e9e-5249-b4d0-54cdc95288ef" };
//  st-a262f3ad-040f-5b60-8d57-87abcc2fa38a
 botOptions.clientId = "cs-d251f53a-06c8-5eb1-b131-7653290ffc38";
 botOptions.clientSecret = "VdqMJlG0GLsKy9ugjnbJqcUnsBRsTOy3Q1YAWzxddlw=";
chatConfig.history.enable = false;
var chatWindowInstance = new chatWindow(chatConfig);

chatWindowInstance.show(chatConfig);
    new KoreChatSDK.chatWindow().show(KoreChatSDK.chatConfig);

