import { useEffect, useState } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../services/ProductService";
import "./ProductManager.css";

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

    const handleCancelEdit = () => {
    setName("");
    setPrice("");
    setEditingId(null);
  };


    // VISUAL (tudo dentro de {...} é JavaScript)
    return (
    <div className="page-wrapper">
      {/* Header fixo no topo com o título principal */}
      <header className="top-header">
        <div className="header-content">
          <span className="header-title">Product Management</span>
        </div>
      </header>

      {/* Conteúdo centralizado na página */}
      <main className="main-container">
        {/* H1 acima do formulário */}
        <h1 className="section-heading">Products</h1>

        <form className="form-box" onSubmit={handleSubmit}>
          <div className="inputs-row">
            <div className="input-group">
              <label htmlFor="product-name">Product Name</label>
              <input
                id="product-name"
                type="text"
                placeholder="Ex: Mechanical Keyboard"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="product-price">Price</label>
              <input
                id="product-price"
                type="number"
                step="0.01"
                placeholder="Ex: 299.90"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                required
              />
            </div>
          </div>

          {/* Botão abaixo dos campos de Product Name e Price */}
          <div className="form-footer">
            <button type="submit" className="btn-primary">
              {editingId ? "Update Product" : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                className="btn-secondary"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Tabela centralizada dos produtos cadastrados */}
        <section className="table-box">
          <div className="table-topbar">
            <span className="table-topbar-title">Registered Products</span>
            <span className="table-count">{products.length}</span>
          </div>

          {products.length === 0 ? (
            <p className="empty-state">No products registered yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="product-table">
                <thead>
                  <tr>
                    <th className="col-id">ID</th>
                    <th>Product Name</th>
                    <th>Price</th>
                    <th className="col-actions">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td className="col-id">#{product.id}</td>
                      <td>{product.name}</td>
                      <td className="col-price">
                        R$ {Number(product.price).toFixed(2)}
                      </td>
                      <td className="col-actions">
                        <div className="actions-group">
                          <button
                            type="button"
                            className="btn-edit"
                            onClick={() => handleEdit(product)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn-delete"
                            onClick={() => handleDelete(product.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default ProductManager;