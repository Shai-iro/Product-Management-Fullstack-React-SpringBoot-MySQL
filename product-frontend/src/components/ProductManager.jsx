import { useEffect, useState } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../services/ProductService";

function ProductManager(){

    //Memória do Componente: const [valorAtual, funçãoParaMudarOValor] = useState(valorInicial);
    const [products, setProducts] = useState([]);   // Guarda a lista de produtos vinda do banco de dados (começa como um array vazio [])
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [editingId, setEditingId] = useState(null);

        //Função que busca todos os produtos no backend
    const loadProducts = async () => {
        const response = await getProducts();       // O 'await' faz o JS esperar o backend responder o GET /api/products antes de continuar
        setProducts(response.data);                 // Pega a lista JSON que veio dentro de response.data salva no estado 'products' 
    };
    
    useEffect(() => {
        getProducts().then((response) => {
            setProducts(response.data);
        });
    }, []);
    

    // Função disparada quando o usuario clica para enviar o formulário (Add ou Update)
    const handleSubmit = async (event) => {
        event.preventDefault();             // Impede o navegador de recarregar a página ao enviar o form

        // Monta o objeto JSON da mesma forma que a classe Product.java espera receber no backend
        const product = {
            name,
            price: Number(price),   // Converte o texto do input para número
        };

        // Verifica se existe algum Id guardado na variavel editingId
        if (editingId) {
            await updateProduct(editingId, product);            // EDIÇÃO: envia um PUT /api/products/{id} para atualizar o produto existente
            setEditingId(null);                                 // Limpa o ID de edição para o formulario voltar ao modo de criação
        } else {
            await createProduct(product);                       // CRIAÇÃO: envia um POST /api/products para salvar um novo produto na database
        }

        // Limpa os dois campos de texto do formulário na tela
        setName("");
        setPrice("");

        // Busca a lista atualizada no backend para refletir a alteração
        loadProducts();
    };

    // Função disparada ao clicar no botão 'Edit' de uma linha na tabela
    const handleEdit = (product) => {
        setName(product.name);      // Preenche o campo de nome do formulário com o nome do produto clicado
        setPrice(product.price);
        setEditingId(product.id);   // Guarda o ID desse produto para avisar ao formulário que agora estamos no modo de edição
    };

    // Função disparada ao clicar no botão 'Delete' de uma linha na tabela 
    const handleDelete = async (id) => {
        await deleteProduct(id);        // Envia um DELETE /api/products/{id} para apagar o registro no MySQL
        loadProducts();
    };


    // VISUAL (tudo dentro de {...} é JavaScript)
    return (
        <div>
            <h1>Product Management</h1>
            
            {/* Quando o formulário for enviado, executa a função handleSubmit */}
            <form onSubmit={handleSubmit}>
                
                <input 
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(event) => setName(event.target.value)}       // A cada letra digitada no teclado, atualiza a variável 'name' com o novo texto
                required 
                />

                <input 
                type="number"
                placeholder="Price"
                value={price}
                onChange={(event) => setPrice(event.target.value)} 
                />

                <button type="Submit">
                    {editingId ? "Update Product" : "Add Product"}
                </button>
            </form>

            <h2>Products</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {/* O .map() percorre cada item da lista 'products' e transforma em uma linha HTML <tr> */}
                    {products.map((product) => (
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.price}</td>

                            <td>
                                {/* Usa () => handleEdit(...) para que a função rode APENAS no clique, e não ao desenhar a tela */}
                                <button onClick={() => handleEdit(product)}>
                                    Edit
                                </button>

                                {/* Passa o ID do produto específico desta linha para ser excluído */}
                                <button onClick={() => handleDelete(product.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductManager;