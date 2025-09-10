using UnityEngine;

public class MovementPlayer : MonoBehaviour
{
    // Start is called once before the first execution of Update after the MonoBehaviour is created
    public float vitesse = 5f;
    public float forceSaut = 7f;
    public Transform detecteurSol;
    public float rayonDetection = 0.1f;
    public LayerMask coucheSol;
    public Animator animator;

    public SpriteRenderer spriteRenderer;

    private Rigidbody2D rb;
    private bool auSol;


    void Start()

    {
        rb = GetComponent<Rigidbody2D>();
        spriteRenderer = GetComponent<SpriteRenderer>();
    }

    // Update is called once per frame
    void Update()
    {
        float movementX = Input.GetAxisRaw("Horizontal");
        auSol = Physics2D.OverlapCircle(detecteurSol.position, rayonDetection, coucheSol);
        // Saut
        if (Input.GetKeyDown(KeyCode.Space) && auSol)
        {
            rb.linearVelocity = new Vector2(rb.linearVelocity.x, forceSaut);
        }
        //Déplacement horizontal
        rb.linearVelocity = new Vector2(movementX * vitesse, rb.linearVelocity.y);

        Flip(movementX);
        float characterMovement = Mathf.Abs(rb.linearVelocity.x);

        animator.SetFloat("Speed", characterMovement);
    }

    void OnDrawGizmos()
    {
        if (detecteurSol != null)
        {
            Gizmos.color = Color.red;
            Gizmos.DrawWireSphere(detecteurSol.position, rayonDetection);
        }
    }

    void Flip(float _velocity)
    {
        if (_velocity > 0.1f)
        {
            spriteRenderer.flipX = false;
        }
        else if (_velocity < -0.1f)
        {
            spriteRenderer.flipX = true;
        }
    }
}
