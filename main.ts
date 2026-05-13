namespace SpriteKind {
    export const LeftPaddles = SpriteKind.create()
    export const rightPaddles = SpriteKind.create()
}

sprites.onOverlap(SpriteKind.Player, SpriteKind.rightPaddles, function on_on_overlap(sprite: Sprite, otherSprite: Sprite) {
    sprite.vx = sprite.vx * -1
    info.player2.changeScoreBy(1)
})
function create_Ball() {
    
    Ball = sprites.create(assets.image`
        Orb
        `, SpriteKind.Player)
    Ball.setVelocity(100, 100)
    Ball.setBounceOnWall(true)
    Ball.y = randint(0, 120)
}

function create_Left_Paddle() {
    
    leftPaddle = sprites.create(assets.image`
            Left Paddle
            `, SpriteKind.LeftPaddles)
    controller.moveSprite(leftPaddle, 0, 150)
    leftPaddle.left = 0
    leftPaddle.setStayInScreen(true)
}

sprites.onOverlap(SpriteKind.Player, SpriteKind.LeftPaddles, function on_on_overlap2(sprite2: Sprite, otherSprite2: Sprite) {
    sprite2.vx = sprite2.vx * -1
    info.changeScoreBy(1)
})
function create_Right_Paddle() {
    
    rightPaddle = sprites.create(assets.image`
            Right Paddle
            `, SpriteKind.rightPaddles)
    controller.moveSprite(rightPaddle, 0, 150)
    rightPaddle.right = 160
    rightPaddle.setStayInScreen(true)
}

let rightPaddle : Sprite = null
let leftPaddle : Sprite = null
let Ball : Sprite = null
blockSettings.writeNumber("Close", 70)
console.log("Hello!")
console.logValue("Z", 90)
create_Ball()
create_Left_Paddle()
create_Right_Paddle()
